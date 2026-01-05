import { useLayoutEffect, useState, useRef } from "react";

type UseNow = (
  updateInterval: number,
  enabled: boolean,
  cb?: (arg: number) => void,
) => number;

export const useNow: UseNow = (updateInterval, enabled, cb) => {
  const cbRef = useRef(cb);
  cbRef.current = cb;
  const [now, setNow] = useState(Date.now());

  useLayoutEffect(() => {
    if (!enabled) {
      return;
    }

    setNow(Date.now());
    cbRef.current?.(Date.now());

    const interval = setInterval(() => {
      setNow(Date.now());
      cbRef.current?.(Date.now());
    }, updateInterval);

    return () => {
      clearInterval(interval);
    };
  }, [updateInterval, enabled]);
  return now;
};
