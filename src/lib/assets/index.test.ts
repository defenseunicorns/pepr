// SPDX-License-Identifier: Apache-2.0
// SPDX-FileCopyrightText: 2023-Present The Pepr Authors
import { it, describe, expect } from "vitest";
import { createWebhookYaml } from "./index";
import { kind } from "kubernetes-fluent-client";
import { ModuleConfig } from "../types";

describe("createWebhookYaml", () => {
  const webhookConfiguration = new kind.MutatingWebhookConfiguration();
  webhookConfiguration.apiVersion = "admissionregistration.k8s.io/v1";
  webhookConfiguration.kind = "MutatingWebhookConfiguration";
  webhookConfiguration.metadata = { name: "pepr-static-test" };
  webhookConfiguration.webhooks = [
    {
      name: "pepr-static-test.pepr.dev",
      admissionReviewVersions: ["v1", "v1beta1"],
      clientConfig: {
        caBundle: "",
        service: {
          name: "pepr-static-test",
          namespace: "pepr-system",
          path: "",
        },
      },
      failurePolicy: "Fail",
      matchPolicy: "Equivalent",
      timeoutSeconds: 15,
      namespaceSelector: {
        matchExpressions: [
          {
            key: "kubernetes.io/metadata.name",
            operator: "NotIn",
            values: ["kube-system", "pepr-system", "something"],
          },
        ],
      },
      sideEffects: "None",
    },
  ];

  const moduleConfig: ModuleConfig = {
    onError: "reject",
    webhookTimeout: 15,
    uuid: "some-uuid",
    alwaysIgnore: {
      namespaces: ["kube-system", "pepr-system"],
    },
    customLabels: { namespace: { "pepr.dev": "" } },
  };

  it("replaces placeholders in the YAML correctly", () => {
    const result = createWebhookYaml("pepr-static-test", moduleConfig, webhookConfiguration);
    expect(result).toContain("{{ .Values.uuid }}");
    expect(result).toContain("{{ .Values.admission.failurePolicy }}");
    expect(result).toContain("{{ .Values.admission.webhookTimeout }}");
    expect(result).toContain("- pepr-system");
    expect(result).toContain("- kube-system");
    expect(result).toContain("{{- range .Values.additionalIgnoredNamespaces }}");
    expect(result).toContain("{{ . }}");
    expect(result).toContain("{{- end }}");
    expect(result).toContain("{{- if .Values.admission.webhookAnnotations }}");
    expect(result).toContain("{{- toYaml .Values.admission.webhookAnnotations | nindent 4 }}");
    expect(result).toContain("{{- if .Values.admission.webhookLabels }}");
    expect(result).toContain("{{- toYaml .Values.admission.webhookLabels | nindent 4 }}");
  });

  it("only replaces failurePolicy and timeoutSeconds keys without corrupting path or caBundle", () => {
    const path = "/mutate/3e34bf2f7b968d8f316477d3534a1a75d8d9f52e3ed467dca7dc710d225990eaFail";
    const caBundle = "LS0tLS1CRUdJTiFail10IgnoreQ0VSVElGSUNBVEUtLS0tLQ==";
    const webhookWithCollisions = new kind.MutatingWebhookConfiguration();
    webhookWithCollisions.apiVersion = "admissionregistration.k8s.io/v1";
    webhookWithCollisions.kind = "MutatingWebhookConfiguration";
    webhookWithCollisions.metadata = { name: "pepr-static-test" };
    webhookWithCollisions.webhooks = [
      {
        ...webhookConfiguration.webhooks![0],
        clientConfig: {
          caBundle,
          service: {
            name: "pepr-static-test",
            namespace: "pepr-system",
            path,
          },
        },
        failurePolicy: "Fail",
        timeoutSeconds: 10,
      },
    ];

    const result = createWebhookYaml(
      "pepr-static-test",
      { ...moduleConfig, onError: "reject", webhookTimeout: 10 },
      webhookWithCollisions,
    );

    expect(result).toContain(path);
    expect(result).toContain(`caBundle: ${caBundle}`);
    expect(result).toContain("failurePolicy: {{ .Values.admission.failurePolicy }}");
    expect(result).toContain("timeoutSeconds: {{ .Values.admission.webhookTimeout }}");

    const ignoreResult = createWebhookYaml(
      "pepr-static-test",
      { ...moduleConfig, onError: "ignore", webhookTimeout: undefined },
      {
        ...webhookWithCollisions,
        webhooks: [{ ...webhookWithCollisions.webhooks![0], failurePolicy: "Ignore" }],
      },
    );

    expect(ignoreResult).toContain(path);
    expect(ignoreResult).toContain(`caBundle: ${caBundle}`);
    expect(ignoreResult).toContain("failurePolicy: {{ .Values.admission.failurePolicy }}");
    expect(ignoreResult).toContain("timeoutSeconds: {{ .Values.admission.webhookTimeout }}");
  });
});
