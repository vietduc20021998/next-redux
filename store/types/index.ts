/**
 * Action Types & Interfaces
 * Định nghĩa tất cả các action types (giống Redux)
 */

import type { CounterState, CounterAction, CounterActionType } from "store/types/counter";

// Re-export counter types
export type { CounterState, CounterAction, CounterActionType };

/**
 * Union Action Type
 * Tất cả các action types từ các features
 */
export type Action = CounterAction;

/**
 * State Interface
 * Định nghĩa shape của global state
 */
export interface AppState {
    counter: CounterState;
    // Thêm các slices khác tại đây
    // user: UserState;
    // modal: ModalState;
}

/**
 * Store Context Interface
 */
export interface StoreContextType {
    state: AppState;
    dispatch: (action: Action) => void;
}
