"use client";

import { createContext } from "react";
import { StoreContextType } from "./types";
import { initialState } from "./reducers";

/**
 * Store Context
 * Context này sẽ được cung cấp bởi StoreProvider
 */
export const StoreContext = createContext<StoreContextType>({
  state: initialState,
  dispatch: () => {},
});

StoreContext.displayName = "StoreContext";
