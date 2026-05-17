import type { AppState, Action } from "store/types";
import { counterReducer, initialCounterState } from "store/reducers/counter";

/**
 * Initial State
 */
export const initialState: AppState = {
    counter: initialCounterState,
};

/**
 * Root Reducer
 * Xử lý tất cả các actions giống Redux
 *
 * @param state - Current state
 * @param action - Action object
 * @returns New state
 */
export function appReducer(state: AppState, action: Action): AppState {
    return {
        counter: counterReducer(state.counter, action),
        // Thêm reducers khác ở đây
        // user: userReducer(state.user, action),
        // modal: modalReducer(state.modal, action),
    };
}

// ==================== Re-exports ====================
export { counterReducer, initialCounterState } from "store/reducers/counter";
