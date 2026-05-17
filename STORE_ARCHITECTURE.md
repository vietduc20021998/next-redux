# Store Architecture - Feature-Based Structure

Hệ thống state management sử dụng **useContext** + **useReducer** với cấu trúc **feature-based**, mỗi feature được quản lý riêng biệt.

## 📁 Cấu Trúc Thư Mục

```
store/
├── types/
│   ├── index.ts               # Base types, AppState interface
│   └── counter/
│       └── index.ts           # Counter action types & state interface
│
├── reducers/
│   ├── index.ts               # Root reducer, appReducer function
│   └── counter/
│       └── index.ts           # Counter reducer logic
│
├── actions/
│   ├── index.ts               # Barrel export, re-export all features
│   └── counter/
│       └── index.ts           # Counter action creators
│
├── StoreContext.tsx           # React Context definition
├── StoreProvider.tsx          # Provider component
├── useStore.ts                # Custom hook để access store
└── index.ts                   # Main barrel export
```

## 🎯 Feature-Based Organization

Mỗi feature (counter, user, modal, etc.) được tổ chức theo cấu trúc:

```
store/
├── types/counter/index.ts        # CounterActionType, CounterState
├── reducers/counter/index.ts     # counterReducer, initialCounterState
└── actions/counter/index.ts      # increment, decrement, reset
```

Tương tự cho các features khác:

```
store/
├── types/user/index.ts
├── reducers/user/index.ts
└── actions/user/index.ts

store/
├── types/modal/index.ts
├── reducers/modal/index.ts
└── actions/modal/index.ts
```

## 📝 File Details

### 1. Types - `store/types/counter/index.ts`

```typescript
// Định nghĩa ActionType dành cho counter
export enum CounterActionType {
  INCREMENT = "counter/INCREMENT",
  DECREMENT = "counter/DECREMENT",
  RESET = "counter/RESET",
}

// State interface
export interface CounterState {
  value: number;
}

// Action interface
export interface CounterAction {
  type: CounterActionType;
  payload?: any;
}
```

### 2. Reducer - `store/reducers/counter/index.ts`

```typescript
export const initialCounterState: CounterState = {
  value: 0,
};

export function counterReducer(
  state: CounterState = initialCounterState,
  action: CounterAction
): CounterState {
  switch (action.type) {
    case CounterActionType.INCREMENT:
      return { ...state, value: state.value + (action.payload || 1) };
    // ...
  }
}
```

### 3. Actions - `store/actions/counter/index.ts`

```typescript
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
```

### 4. Root Reducer - `store/reducers/index.ts`

```typescript
export const initialState: AppState = {
  counter: initialCounterState,
  // thêm features khác
};

export function appReducer(state: AppState, action: Action): AppState {
  return {
    counter: counterReducer(state.counter, action),
    // thêm features khác
  };
}
```

### 5. Root Types - `store/types/index.ts`

```typescript
import type { CounterState, CounterAction } from "@/store/types/counter";

export interface AppState {
  counter: CounterState;
  // thêm features khác
}

export type Action = CounterAction;
// | UserAction | ModalAction | ...
```

## 🚀 Sử Dụng trong Component

```typescript
"use client";

import { useStore } from "@/store/useStore";
import { actions } from "@/store";

export function MyComponent() {
  const { state, dispatch } = useStore();

  // Counter actions - organized by feature
  return (
    <>
      <p>Count: {state.counter.value}</p>
      <button onClick={() => dispatch(actions.counter.increment())}>
        +
      </button>
      <button onClick={() => dispatch(actions.counter.decrement())}>
        -
      </button>
    </>
  );
}
```

## ➕ Thêm Feature Mới

Ví dụ: Thêm feature **User Authentication**

### Step 1: Tạo folder structure

```
store/types/user/index.ts
store/reducers/user/index.ts
store/actions/user/index.ts
```

### Step 2: Định nghĩa types - `store/types/user/index.ts`

```typescript
export enum UserActionType {
  LOGIN = "user/LOGIN",
  LOGOUT = "user/LOGOUT",
  UPDATE_PROFILE = "user/UPDATE_PROFILE",
}

export interface UserState {
  isLoggedIn: boolean;
  name: string;
  email: string;
}

export interface UserAction {
  type: UserActionType;
  payload?: any;
}
```

### Step 3: Tạo reducer - `store/reducers/user/index.ts`

```typescript
import type { UserState, UserAction } from "@/store/types/user";
import { UserActionType } from "@/store/types/user";

export const initialUserState: UserState = {
  isLoggedIn: false,
  name: "",
  email: "",
};

export function userReducer(
  state: UserState = initialUserState,
  action: UserAction
): UserState {
  switch (action.type) {
    case UserActionType.LOGIN:
      return {
        isLoggedIn: true,
        name: action.payload.name,
        email: action.payload.email,
      };

    case UserActionType.LOGOUT:
      return initialUserState;

    case UserActionType.UPDATE_PROFILE:
      return { ...state, ...action.payload };

    default:
      return state;
  }
}
```

### Step 4: Tạo actions - `store/actions/user/index.ts`

```typescript
import type { UserAction } from "@/store/types/user";
import { UserActionType } from "@/store/types/user";

export const login = (name: string, email: string): UserAction => ({
  type: UserActionType.LOGIN,
  payload: { name, email },
});

export const logout = (): UserAction => ({
  type: UserActionType.LOGOUT,
});

export const updateProfile = (profile: any): UserAction => ({
  type: UserActionType.UPDATE_PROFILE,
  payload: profile,
});
```

### Step 5: Cập nhật root types - `store/types/index.ts`

```typescript
import type { CounterState, CounterAction } from "@/store/types/counter";
import type { UserState, UserAction } from "@/store/types/user";

export interface AppState {
  counter: CounterState;
  user: UserState;
}

export type Action = CounterAction | UserAction;
```

### Step 6: Cập nhật root reducer - `store/reducers/index.ts`

```typescript
import { counterReducer, initialCounterState } from "@/store/reducers/counter";
import { userReducer, initialUserState } from "@/store/reducers/user";

export const initialState: AppState = {
  counter: initialCounterState,
  user: initialUserState,
};

export function appReducer(state: AppState, action: Action): AppState {
  return {
    counter: counterReducer(state.counter, action),
    user: userReducer(state.user, action),
  };
}
```

### Step 7: Export actions - `store/actions/index.ts`

```typescript
export * as counter from "@/store/actions/counter";
export * as user from "@/store/actions/user";  // ← Add this line
```

### Step 8: Sử dụng trong component

```typescript
"use client";

import { useStore } from "@/store/useStore";
import { actions } from "@/store";

export function UserProfile() {
  const { state, dispatch } = useStore();

  return (
    <>
      {state.user.isLoggedIn ? (
        <>
          <p>Welcome, {state.user.name}!</p>
          <button onClick={() => dispatch(actions.user.logout())}>
            Logout
          </button>
        </>
      ) : (
        <button
          onClick={() =>
            dispatch(actions.user.login("John", "john@example.com"))
          }
        >
          Login
        </button>
      )}
    </>
  );
}
```

## 📊 Import Patterns

### Import từ features

```typescript
// Counter
import { actions } from "@/store";
dispatch(actions.counter.increment());
dispatch(actions.counter.decrement());

// User
dispatch(actions.user.login("name", "email"));
dispatch(actions.user.logout());
```

### Import specific action

```typescript
import { actions } from "@/store";
const { counter } = actions;

dispatch(counter.increment());
```

## ✅ Lợi Ích của Cấu Trúc Này

✅ **Scalable** - Dễ thêm features mới mà không ảnh hưởng existing  
✅ **Maintainable** - Mỗi feature độc lập, dễ debug  
✅ **Modular** - Features tách biệt rõ ràng  
✅ **Type-Safe** - Full TypeScript support  
✅ **Organized** - Code dễ tìm và update  

## 📚 Tóm Tắt Workflow

```
1. Tạo folder structure cho feature
   - store/types/[feature]/index.ts
   - store/reducers/[feature]/index.ts
   - store/actions/[feature]/index.ts

2. Định nghĩa ActionType, State, Action interface

3. Tạo reducer logic

4. Tạo action creators

5. Cập nhật root types, reducer, actions

6. Import actions và sử dụng trong components
```

---

**🎯 Key Takeaway:** Mỗi feature là một "slice" độc lập, dễ quản lý và mở rộng!
