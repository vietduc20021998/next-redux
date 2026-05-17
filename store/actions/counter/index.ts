import type { CounterAction } from "store/types/counter";
import { CounterActionType } from "store/types/counter";

/**
 * Counter Action Creators
 * Các hàm tạo action objects (giống Redux)
 */

export const increment = (amount: number = 1): CounterAction => ({
  type: CounterActionType.INCREMENT,
  payload: amount,
});

export const decrement = (amount: number = 1): CounterAction => ({
  type: CounterActionType.DECREMENT,
  payload: amount,
});

export const reset = (): CounterAction => ({
  type: CounterActionType.RESET,
});
