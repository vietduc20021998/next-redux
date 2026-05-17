"use client";

import { useStore } from "store/useStore";
import { actions } from "store";

/**
 * Counter Component Example
 * Demo cách sử dụng global state
 */
export function Counter() {
    const { state, dispatch } = useStore();
    const count = state.counter.value;

    return (
        <div className="flex flex-col items-center gap-4 p-6 border rounded-lg">
            <h2 className="text-2xl font-bold">Counter</h2>

            <div className="text-4xl font-bold text-blue-600">{count}</div>

            <div className="flex gap-2">
                <button
                    onClick={() => dispatch(actions.counter.decrement())}
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                    -
                </button>

                <button
                    onClick={() => dispatch(actions.counter.reset())}
                    className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                >
                    Reset
                </button>

                <button
                    onClick={() => dispatch(actions.counter.increment())}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                    +
                </button>
            </div>

            <button
                onClick={() => dispatch(actions.counter.increment(5))}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
                +5
            </button>
        </div>
    );
}
