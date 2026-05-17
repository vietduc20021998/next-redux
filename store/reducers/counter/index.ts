import type { CounterState, CounterAction } from "store/types/counter";
import { CounterActionType } from "store/types/counter";

/**
 * Counter Initial State
 */
export const initialCounterState: CounterState = {
  value: 0,
};

/**
 * Counter Reducer
 * Quản lý counter slice của state
 */
export function counterReducer(
  state: CounterState = initialCounterState,
  action: CounterAction
): CounterState {
  switch (action.type) {
    case CounterActionType.INCREMENT:
      return {
        ...state,
        value: state.value + (action.payload || 1),
      };

    case CounterActionType.DECREMENT:
      return {
        ...state,
        value: state.value - (action.payload || 1),
      };

    case CounterActionType.RESET:
      return {
        ...state,
        value: 0,
      };

    default:
      return state;
  }
}
