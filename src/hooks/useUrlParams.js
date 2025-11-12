import { useCallback, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * Custom hook to manage URL search params as state
 * @param {Object} defaults - Default values for params
 * @returns {[Object, Function]} - [params object, setParams function]
 */
export default function useUrlParams(defaults = {}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultsRef = useRef(defaults);

  const params = useMemo(() => {
    const result = { ...defaultsRef.current };
    for (const key in defaultsRef.current) {
      const value = searchParams.get(key);
      if (value !== null) {
        if (typeof defaultsRef.current[key] === "number") {
          result[key] = Number(value);
        } else if (typeof defaultsRef.current[key] === "boolean") {
          result[key] = value === "true";
        } else {
          result[key] = value;
        }
      }
    }
    return result;
  }, [searchParams]);

  const setParams = useCallback(
    (updates) => {
      const newParams = typeof updates === "function" ? updates(params) : { ...params, ...updates };
      const sp = new URLSearchParams();
      
      for (const key in newParams) {
        const value = newParams[key];
        if (value !== "" && value !== null && value !== undefined) {
          sp.set(key, String(value));
        }
      }
      
      setSearchParams(sp, { replace: true });
    },
    [params, setSearchParams]
  );

  return [params, setParams];
}
