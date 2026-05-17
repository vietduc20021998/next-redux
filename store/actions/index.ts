/**
 * Action Creators (Barrel Export)
 * Re-export tất cả actions từ các features
 */

// Counter actions
export * as counter from "store/actions/counter";

// ==================== Hướng dẫn thêm feature mới ====================
/*
 * Để thêm feature mới (ví dụ: user):
 *
 * Bước 1: Tạo folder structure
 *   store/types/user/index.ts
 *   store/reducers/user/index.ts
 *   store/actions/user/index.ts
 *
 * Bước 2: Định nghĩa types trong store/types/user/index.ts
 *   export enum UserActionType {
 *     LOGIN = "user/LOGIN",
 *     LOGOUT = "user/LOGOUT",
 *   }
 *   export interface UserState { ... }
 *   export interface UserAction { ... }
 *
 * Bước 3: Tạo reducer trong store/reducers/user/index.ts
 *   export const initialUserState: UserState = { ... }
 *   export function userReducer(state, action) { ... }
 *
 * Bước 4: Tạo actions trong store/actions/user/index.ts
 *   export const login = (email) => ({ type: UserActionType.LOGIN, payload: email })
 *   export const logout = () => ({ type: UserActionType.LOGOUT })
 *
 * Bước 5: Cập nhật store/types/index.ts
 *   import type { UserState, UserAction } from "@/store/types/user"
 *   export interface AppState { user: UserState; }
 *   export type Action = CounterAction | UserAction
 *
 * Bước 6: Cập nhật store/reducers/index.ts
 *   import { userReducer, initialUserState } from "@/store/reducers/user"
 *   export const initialState = { counter: ..., user: initialUserState }
 *   export function appReducer(state, action) {
 *     return { counter: ..., user: userReducer(state.user, action) }
 *   }
 *
 * Bước 7: Cập nhật store/actions/index.ts
 *   export * as user from "@/store/actions/user"
 *
 * Bước 8: Import trong component
 *   import { useStore } from "@/store/useStore"
 *   import { user } from "@/store/actions"
 *   const { dispatch } = useStore()
 *   dispatch(user.login("email@example.com"))
 */
