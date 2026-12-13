import { useSyncExternalStore } from "react";

export function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {}, // subscribe (no-op)
    () => true, // getSnapshot (client)
    () => false, // getServerSnapshot (server)
  );
}