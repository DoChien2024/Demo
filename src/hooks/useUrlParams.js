import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * Quản lý URL search params như state
 * @example const [params, setParams] = useUrlParams({ page: 1, search: "" });
 */
export default function useUrlParams(defaults = {}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultsRef = useRef(defaults);
  const initializedRef = useRef(false);

  const params = useMemo(() => {
    const result = { ...defaultsRef.current };
    for (const key in defaultsRef.current) {
      const value = searchParams.get(key);
      if (value !== null) {
        const defaultValue = defaultsRef.current[key];
        if (typeof defaultValue === "number") {
          result[key] = Number(value);
        } else if (typeof defaultValue === "boolean") {
          result[key] = value === "true";
        } else {
          result[key] = value;
        }
      }
    }
    return result;
  }, [searchParams]);

  const setParams = useCallback((updates) => {
    const newParams = typeof updates === "function" ? updates(params) : { ...params, ...updates };
    const sp = new URLSearchParams();
    
    for (const key in newParams) {
      const value = newParams[key];
      if (value !== "" && value !== null && value !== undefined) {
        sp.set(key, String(value));
      }
    }
    
    setSearchParams(sp, { replace: true });
  }, [params, setSearchParams]);

  // Tự động đẩy params lên URL khi lần đầu load
  useEffect(() => {
    if (!initializedRef.current && searchParams.toString().length === 0) {
      initializedRef.current = true;
      setParams(defaultsRef.current);
    }
  }, []);

  return [params, setParams];
}

/**
 * Input có debounce tự động sync với URL
 * @example const [searchInput, setSearchInput] = useDebouncedUrlParam(params.search, setParams, 'search');
 */
export function useDebouncedUrlParam(paramValue, setParams, paramName, delay = 500) {
  const [inputValue, setInputValue] = useState(paramValue);
  const [debouncedValue, setDebouncedValue] = useState(inputValue);
  
  // Debounce
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(inputValue), delay);
    return () => clearTimeout(timer);
  }, [inputValue, delay]);
  
  // Sync input khi URL thay đổi
  useEffect(() => {
    if (paramValue !== inputValue && paramValue !== debouncedValue) {
      setInputValue(paramValue);
    }
  }, [paramValue]);
  
  // Sync URL khi debounced value thay đổi
  useEffect(() => {
    if (debouncedValue !== paramValue) {
      setParams({ [paramName]: debouncedValue, page: 1 });
    }
  }, [debouncedValue, paramValue, setParams, paramName]);
  
  return [inputValue, setInputValue];
}
