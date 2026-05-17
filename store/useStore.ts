"use client";

import { useContext } from "react";
import { StoreContext } from "./StoreContext";

/**
 * Custom Hook: useStore
 * Sử dụng global state trong components
 *
 * @returns { state, dispatch }
 *
 * @example
 * // Trong component
 * import { useStore } from '@/store/useStore'
 * import { increment } from '@/store/actions'
 *
 * export function Counter() {
 *   const { state, dispatch } = useStore()
 *
 *   return (
 *     <>
 *       <p>Count: {state.counter.value}</p>
 *       <button onClick={() => dispatch(increment())}>
 *         Increment
 *       </button>
 *     </>
 *   )
 * }
 */
export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error(
      "useStore must be used within a StoreProvider. Make sure to wrap your app with <StoreProvider>"
    );
  }

  return context;
}
