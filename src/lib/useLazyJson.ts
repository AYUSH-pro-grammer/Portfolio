import { useEffect, useState } from "react";

/**
 * Loads a large Lottie animation after the page has rendered instead of shipping
 * it in the main bundle. Returns null until it arrives.
 */
export function useLazyJson<T = unknown>(load: () => Promise<{ default: T }>) {
  const [data, setData] = useState<T | null>(null);
  useEffect(() => {
    let live = true;
    load().then((m) => live && setData(m.default));
    return () => {
      live = false;
    };
    // `load` is a stable inline import; run once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return data;
}
