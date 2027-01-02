import { DataStore, Storage } from "../core/storage";
import { startsWith } from "ramda";
import Log, { redactedStore } from "../telemetry/logger";
import { K8s } from "kubernetes-fluent-client";
import { Store } from "../k8s";
import { Operation } from "kubernetes-fluent-client";
import { fillStoreCache, sendUpdatesAndFlushCache, storeKeyOwner } from "./storeCache";

export interface StoreMigration {
  name: string;
  namespace: string;
  store: Store;
  stores: Record<string, Storage>;
  setupWatch: () => void;
}

export async function migrateAndSetupWatch(storeData: StoreMigration): Promise<void> {
  const { store, namespace, name, stores, setupWatch } = storeData;

  Log.debug(redactedStore(store), "Pepr Store migration");
  // Add cacheID label to store
  await K8s(Store, { namespace, name }).Patch([
    {
      op: "add",
      path: "/metadata/labels/pepr.dev-cacheID",
      value: `${Date.now()}`,
    },
  ]);

  const data: DataStore = store.data;
  let storeCache: Record<string, Operation> = {};

  const capabilityNames = Object.keys(stores);
  for (const name of capabilityNames) {
    // Get the prefix offset for the keys
    const offset = `${name}-`.length;

    // Loop over each key in the store
    for (const key of Object.keys(data)) {
      // Match on the capability that owns the key for non v2 keys
      if (storeKeyOwner(key, capabilityNames) === name && !startsWith(`${name}-v2`, key)) {
        // populate migrate cache
        storeCache = fillStoreCache(storeCache, name, "remove", {
          key: [key.slice(offset)],
          value: data[key],
        });
        storeCache = fillStoreCache(storeCache, name, "add", {
          key: [key.slice(offset)],
          value: data[key],
          version: "v2",
        });
      }
    }
  }
  await sendUpdatesAndFlushCache(storeCache, namespace, name);
  setupWatch();
}
