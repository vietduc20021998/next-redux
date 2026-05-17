# Store - Global State Management với useContext

Hệ thống state management tương tự Redux nhưng sử dụng **useContext** và **useReducer**, không dùng external libraries.

**Cấu trúc đã được refactor để dùng Feature-Based Organization** - mỗi feature được quản lý riêng biệt.

## 📁 Cấu Trúc Folder

```
store/
├── types/
│   ├── index.ts               # Base types, AppState
│   └── counter/index.ts       # Counter feature types
│
├── reducers/
│   ├── index.ts               # Root reducer
│   └── counter/index.ts       # Counter reducer
│
├── actions/
│   ├── index.ts               # Barrel export
│   └── counter/index.ts       # Counter actions
│
├── StoreContext.tsx           # React Context
├── StoreProvider.tsx          # Provider component
├── useStore.ts                # Custom hook
└── index.ts                   # Main exports
```

## 🚀 Cách Sử Dụng

### 1. Setup trong `app/layout.tsx`

```tsx
import { StoreProvider } from "@/store/StoreProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
```

### 2. Sử dụng trong Component

```tsx
"use client";

import { useStore } from "@/store/useStore";
import { actions } from "@/store";

export function MyComponent() {
  const { state, dispatch } = useStore();

  return (
    <div>
      <p>Count: {state.counter.value}</p>
      <button onClick={() => dispatch(actions.counter.increment())}>+</button>
      <button onClick={() => dispatch(actions.counter.decrement())}>-</button>
    </div>
  );
}
```

## 📝 Thêm Feature Mới

Ví dụ: Thêm feature User Management

### Bước 1: Tạo folder structure

```
store/types/user/index.ts
store/reducers/user/index.ts
store/actions/user/index.ts
```

### Bước 2: Thêm types trong `store/types/user/index.ts`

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

### Bước 3: Tạo Reducer trong `store/reducers/user/index.ts`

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

### Bước 4: Tạo Actions trong `store/actions/user/index.ts`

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

### Bước 5: Cập nhật Root Types `store/types/index.ts`

```typescript
import type { CounterState, CounterAction } from "@/store/types/counter";
import type { UserState, UserAction } from "@/store/types/user";

export interface AppState {
  counter: CounterState;
  user: UserState;  // ← Add this
}

export type Action = CounterAction | UserAction;  // ← Update this
```

### Bước 6: Cập nhật Root Reducer `store/reducers/index.ts`

```typescript
import { counterReducer, initialCounterState } from "@/store/reducers/counter";
import { userReducer, initialUserState } from "@/store/reducers/user";  // ← Add

export const initialState: AppState = {
  counter: initialCounterState,
  user: initialUserState,  // ← Add
};

export function appReducer(state: AppState, action: Action): AppState {
  return {
    counter: counterReducer(state.counter, action),
    user: userReducer(state.user, action),  // ← Add
  };
}
```

### Bước 7: Export Actions `store/actions/index.ts`

```typescript
export * as counter from "@/store/actions/counter";
export * as user from "@/store/actions/user";  // ← Add this line
```

### Bước 8: Sử dụng trong Component

```tsx
"use client";

import { useStore } from "@/store/useStore";
import { actions } from "@/store";

export function UserProfile() {
  const { state, dispatch } = useStore();

  return (
    <div>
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
    </div>
  );
}
```

## 🎯 Best Practices

1. **Keep Actions Immutable**: Luôn tạo state mới thay vì mutate state cũ
2. **Action Payload**: Sử dụng `payload` để truyền dữ liệu
3. **Organize by Feature**: Nhóm actions/state theo feature
4. **Use Const for Actions**: Dùng hằng số để tránh lỗi gõ

## ✅ Lợi Ích

✅ Không cần external libraries  
✅ Dễ hiểu, tương tự Redux  
✅ Dễ mở rộng  
✅ Dùng React built-in APIs  
✅ TypeScript support  

## 📚 File References

- **Types**: [store/types/index.ts](../store/types/index.ts)
- **Reducers**: [store/reducers/index.ts](../store/reducers/index.ts)
- **Actions**: [store/actions/index.ts](../store/actions/index.ts)
- **Provider**: [store/StoreProvider.tsx](../store/StoreProvider.tsx)
- **Hook**: [store/useStore.ts](../store/useStore.ts)
- **Example**: [components/Counter.tsx](../components/Counter.tsx)
