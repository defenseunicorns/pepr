// SPDX-License-Identifier: Apache-2.0
// SPDX-FileCopyrightText: 2023-Present The Pepr Authors

import { AdjudicationResult, Binding } from "../types";
import { Operation } from "../enums";
import { KubernetesObject } from "kubernetes-fluent-client";
import { AdmissionRequest } from "../common-types";
import { carriedName } from "./adjudicators/kubernetesObject";
import {
  adjudicateMisboundDeleteWithDeletionTimestamp,
  adjudicateMismatchedDeletionTimestamp,
  adjudicateMismatchedEvent,
  adjudicateMismatchedName,
  adjudicateMismatchedGroup,
  adjudicateMismatchedVersion,
  adjudicateMismatchedKind,
  adjudicateUnbindableNamespaces,
  adjudicateUncarryableNamespace,
  adjudicateMismatchedNamespace,
  adjudicateMismatchedLabels,
  adjudicateMismatchedAnnotations,
  adjudicateMismatchedNamespaceRegex,
  adjudicateMismatchedNameRegex,
  adjudicateCarriesIgnoredNamespace,
  adjudicateMissingCarriableNamespace,
  adjudicateMisboundNamespace,
} from "./adjudication";

type Adjudicator = () => AdjudicationResult;

export interface SkipRequestResult {
  reason: string;
  skippedOnlyByUnassignedGenerateName: boolean;
}

function hasUnassignedGenerateName(req: AdmissionRequest): boolean {
  const generateName = req.object?.metadata?.generateName;
  return (
    req.operation === Operation.CREATE &&
    carriedName(req.object) === "" &&
    typeof generateName === "string" &&
    generateName.trim() !== ""
  );
}

/**
 * evaluateSkipRequest evaluates an admission request against binding filters and
 * indicates whether a skip was caused solely by a name or name-regex filter on a
 * CREATE request whose metadata.name is empty while metadata.generateName is set.
 *
 * @param binding the action binding
 * @param req the incoming request
 * @param capabilityNamespaces the namespaces allowed by capability
 * @param ignoredNamespaces the namespaces ignored by module config
 */
export function evaluateSkipRequest(
  binding: Binding,
  req: AdmissionRequest,
  capabilityNamespaces: string[],
  ignoredNamespaces?: string[],
): SkipRequestResult {
  const obj = (req.operation === Operation.DELETE ? req.oldObject : req.object)!;
  const prefix = "Ignoring Admission Callback:";
  const nameAdjudicator: Adjudicator = () => adjudicateMismatchedName(binding, obj);
  const nameRegexAdjudicator: Adjudicator = () => adjudicateMismatchedNameRegex(binding, obj);
  const isNameAdjudicator = (fn: Adjudicator): boolean =>
    fn === nameAdjudicator || fn === nameRegexAdjudicator;

  const adjudicators: Adjudicator[] = [
    (): AdjudicationResult => adjudicateMisboundDeleteWithDeletionTimestamp(binding),
    (): AdjudicationResult => adjudicateMismatchedDeletionTimestamp(binding, obj),
    (): AdjudicationResult => adjudicateMismatchedEvent(binding, req),
    nameAdjudicator,
    (): AdjudicationResult => adjudicateMismatchedGroup(binding, req),
    (): AdjudicationResult => adjudicateMismatchedVersion(binding, req),
    (): AdjudicationResult => adjudicateMismatchedKind(binding, req),
    (): AdjudicationResult => adjudicateUnbindableNamespaces(capabilityNamespaces, binding),
    (): AdjudicationResult => adjudicateUncarryableNamespace(capabilityNamespaces, obj),
    (): AdjudicationResult => adjudicateMismatchedNamespace(binding, obj),
    (): AdjudicationResult => adjudicateMismatchedLabels(binding, obj),
    (): AdjudicationResult => adjudicateMismatchedAnnotations(binding, obj),
    (): AdjudicationResult => adjudicateMismatchedNamespaceRegex(binding, obj),
    nameRegexAdjudicator,
    (): AdjudicationResult => adjudicateCarriesIgnoredNamespace(ignoredNamespaces, obj),
    (): AdjudicationResult => adjudicateMissingCarriableNamespace(capabilityNamespaces, obj),
  ];

  for (let i = 0; i < adjudicators.length; i++) {
    const result = adjudicators[i]();
    if (!result) {
      continue;
    }

    const reason = `${prefix} ${result}`;
    if (!isNameAdjudicator(adjudicators[i]) || !hasUnassignedGenerateName(req)) {
      return { reason, skippedOnlyByUnassignedGenerateName: false };
    }

    const otherReasonExists = adjudicators
      .slice(i + 1)
      .some(adjudicator => !isNameAdjudicator(adjudicator) && Boolean(adjudicator()));

    return { reason, skippedOnlyByUnassignedGenerateName: !otherReasonExists };
  }

  return { reason: "", skippedOnlyByUnassignedGenerateName: false };
}

/**
 * shouldSkipRequest determines if an admission request should be skipped based on the binding filters.
 *
 * @param binding the action binding
 * @param req the incoming request
 * @param capabilityNamespaces the namespaces allowed by capability
 * @param ignoredNamespaces the namespaces ignored by module config
 * @returns
 */
export function shouldSkipRequest(
  binding: Binding,
  req: AdmissionRequest,
  capabilityNamespaces: string[],
  ignoredNamespaces?: string[],
): string {
  return evaluateSkipRequest(binding, req, capabilityNamespaces, ignoredNamespaces).reason;
}

/**
 * filterNoMatchReason determines whether a callback should be skipped after
 *  receiving an update event from the API server, based on the binding filters.
 *
 * @param binding the action binding
 * @param kubernetesObject the incoming kubernetes object
 * @param capabilityNamespaces the namespaces allowed by capability
 * @param ignoredNamespaces the namespaces ignored by module config
 */
export function filterNoMatchReason(
  binding: Binding,
  obj: Partial<KubernetesObject>,
  capabilityNamespaces: string[],
  ignoredNamespaces?: string[],
): string {
  const prefix = "Ignoring Watch Callback:";

  const adjudicators: Adjudicator[] = [
    (): AdjudicationResult => adjudicateMismatchedDeletionTimestamp(binding, obj),
    (): AdjudicationResult => adjudicateMismatchedName(binding, obj),
    (): AdjudicationResult => adjudicateMisboundNamespace(binding),
    (): AdjudicationResult => adjudicateMismatchedLabels(binding, obj),
    (): AdjudicationResult => adjudicateMismatchedAnnotations(binding, obj),
    (): AdjudicationResult => adjudicateUncarryableNamespace(capabilityNamespaces, obj),
    (): AdjudicationResult => adjudicateUnbindableNamespaces(capabilityNamespaces, binding),
    (): AdjudicationResult => adjudicateMismatchedNamespace(binding, obj),
    (): AdjudicationResult => adjudicateMismatchedNamespaceRegex(binding, obj),
    (): AdjudicationResult => adjudicateMismatchedNameRegex(binding, obj),
    (): AdjudicationResult => adjudicateCarriesIgnoredNamespace(ignoredNamespaces, obj),
    (): AdjudicationResult => adjudicateMissingCarriableNamespace(capabilityNamespaces, obj),
  ];

  for (const adjudicator of adjudicators) {
    const result = adjudicator();
    if (result) {
      return `${prefix} ${result}`;
    }
  }

  return "";
}
