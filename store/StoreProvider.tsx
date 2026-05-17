"use client";

import { ReactNode, useReducer } from "react";
import { initialState } from "store";
import { appReducer } from "./reducers";
import { StoreContext } from "./StoreContext";

interface StoreProviderProps {
    children: ReactNode;
}

/**
 * Store Provider Component
 * Bọc ứng dụng để cung cấp global state
 *
 * @example
 * // Trong app/layout.tsx
 * import { StoreProvider } from '@/store/StoreProvider'
 *
 * export default function RootLayout({children}) {
 *   return (
 *     <StoreProvider>
 *       {children}
 *     </StoreProvider>
 *   )
 * }
 */
export function StoreProvider({ children }: StoreProviderProps) {
    const [state, dispatch] = useReducer(appReducer, initialState);

    return (
        <StoreContext.Provider value={{ state, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
}
