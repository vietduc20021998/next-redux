/**
 * Counter Action Types & Interfaces
 */

export enum CounterActionType {
  INCREMENT = "counter/INCREMENT",
  DECREMENT = "counter/DECREMENT",
  RESET = "counter/RESET",
}

export interface CounterState {
  value: number;
}

export interface CounterAction {
  type: CounterActionType;
  payload?: any;
}
