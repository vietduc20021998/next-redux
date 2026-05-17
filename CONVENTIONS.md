# Code Organization Conventions

Hướng dẫn tổ chức code cho dự án Next.js + Store.

## 📁 Folder Structure Rules

### 1. **Single File → Trực tiếp trong thư mục cha**

Nếu chức năng chỉ có 1 file, để trực tiếp trong thư mục cha:

```
hooks/
├── useAuth.ts         ✅ Chỉ có 1 file
└── useLocalStorage.ts ✅ Chỉ có 1 file

components/
├── Button.tsx         ✅ Chỉ có 1 file
└── Card.tsx           ✅ Chỉ có 1 file
```

### 2. **Multiple Files → Folder riêng với index.ts**

Khi chức năng có 2 file trở lên, tạo folder riêng:

```
hooks/
├── useCounter/           ✅ Folder vì có 2+ files
│   ├── index.ts
│   ├── useCounter.ts
│   └── types.ts
│
├── useAuth/              ✅ Folder vì có 2+ files
│   ├── index.ts
│   ├── useAuth.ts
│   ├── utils.ts
│   └── constants.ts
│
└── useLocalStorage.ts    ✅ File vì chỉ có 1 file

components/
├── Counter/              ✅ Folder vì có 2+ files
│   ├── index.tsx
│   ├── Counter.tsx
│   ├── Counter.module.css
│   └── types.ts
│
├── Layout/               ✅ Folder vì có 2+ files
│   ├── index.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── types.ts
│
└── Badge.tsx             ✅ File vì chỉ có 1 file
```

## 📝 File Naming Convention

### Hooks
```
hooks/
├── useAuth.ts                    # Single file
│
├── useCounter/                   # Multiple files
│   ├── index.ts                 # Export useCounter hook
│   ├── useCounter.ts           # Hook logic
│   ├── types.ts                # TypeScript types
│   └── utils.ts                # Helper functions
│
└── useForm/
    ├── index.ts
    ├── useForm.ts
    ├── types.ts
    ├── validation.ts
    └── constants.ts
```

### Components
```
components/
├── Button.tsx                    # Single file component
│
├── Counter/                      # Multiple files
│   ├── index.tsx               # Export Counter component
│   ├── Counter.tsx             # Main component logic
│   ├── types.ts                # Props, interfaces
│   ├── utils.ts                # Helper functions
│   └── Counter.module.css      # Scoped styles (optional)
│
└── Form/
    ├── index.tsx
    ├── Form.tsx
    ├── FormField.tsx
    ├── types.ts
    └── validation.ts
```

### Store (Actions, Reducers)
```
store/
├── types/
│   └── index.ts                # All types, ActionType enum

├── reducers/
│   └── index.ts                # appReducer, slices

├── actions/
│   ├── index.ts                # Export all actions
│   ├── counter.ts             # Counter actions (nếu complex)
│   └── user.ts                # User actions (nếu complex)

└── hooks/
    ├── index.ts
    ├── useCounter.ts          # Custom hook cho counter feature
    └── useAuth.ts             # Custom hook cho auth feature
```

## 📂 Ví dụ Chi Tiết

### ❌ SAI - Cấu trúc lộn xộn
```
components/
├── Counter.tsx          (chứa logic + JSX + styles)
├── Button.tsx
└── ...

hooks/
├── useCounter.ts        (chứa logic lẫn lộn)
└── useAuth.ts
```

### ✅ ĐÚNG - Cấu trúc sạch sẽ
```
components/
├── Counter/
│   ├── index.tsx               # Re-export Counter
│   ├── Counter.tsx             # Component JSX
│   ├── types.ts                # Props interface
│   ├── useCounter.ts          # Custom hook (nếu phức tạp)
│   └── Counter.module.css      # Styles
│
├── Button.tsx                  # Simple component

└── Badge.tsx                   # Simple component

hooks/
├── useCounter/
│   ├── index.ts
│   ├── useCounter.ts
│   ├── types.ts
│   └── utils.ts
│
├── useAuth/
│   ├── index.ts
│   ├── useAuth.ts
│   ├── types.ts
│   ├── utils.ts
│   └── constants.ts
│
└── useLocalStorage.ts          # Simple hook
```

## 🎯 Index.ts Pattern

### Hook Index

```typescript
// hooks/useCounter/index.ts
export { useCounter } from "./useCounter";
export type { UseCounterOptions, UseCounterReturn } from "./types";
export * as counterUtils from "./utils";
```

```typescript
// hooks/useCounter/useCounter.ts
export function useCounter(initialValue: number = 0) {
  // hook logic
}
```

### Component Index

```typescript
// components/Counter/index.tsx
export { Counter } from "./Counter";
export type { CounterProps } from "./types";
```

```typescript
// components/Counter/Counter.tsx
import type { CounterProps } from "./types";

export function Counter({ initialValue }: CounterProps) {
  // component logic
}
```

## 📦 Import Path Rules

### Từ Single File
```typescript
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/Button";
```

### Từ Folder với index.ts
```typescript
import { useCounter } from "@/hooks/useCounter";
import { Counter } from "@/components/Counter";
import type { CounterProps } from "@/components/Counter";
```

**Không cần ghi `index.ts` vì Next.js/TypeScript tự resolve!**

## ✅ Refactor Checklist

Khi chức năng có 2 file trở lên:

- [ ] Tạo folder với tên chức năng
- [ ] Tạo `index.ts` để export
- [ ] Di chuyển file chính vào folder
- [ ] Tách types vào `types.ts`
- [ ] Tách utils vào `utils.ts` (nếu có)
- [ ] Cập nhật imports trong project
- [ ] Test xác nhận hoạt động

## 🔄 Ví dụ Migration

### Step 1: Ban đầu chỉ có 1 file
```
components/
└── Counter.tsx
```

### Step 2: Khi thêm styles, types, utils
```
components/
├── Counter/
│   ├── index.tsx
│   ├── Counter.tsx
│   ├── types.ts
│   ├── utils.ts
│   └── Counter.module.css
│
└── ... (other components)
```

### Step 3: Update imports
```typescript
// Cũ
import { Counter } from "@/components/Counter";

// Vẫn hoạt động! (thanks to index.ts)
import { Counter } from "@/components/Counter";
```

## 📋 Summary

| Cách | Khi nào | Ví dụ |
|------|---------|--------|
| **File đơn** | 1 file | `hooks/useAuth.ts`, `components/Button.tsx` |
| **Folder + index.ts** | 2+ files | `hooks/useCounter/`, `components/Counter/` |
| **Path Alias** | Luôn dùng | `@/hooks/...`, `@/components/...` |
| **Index Export** | Folder | Export từ `index.ts` để dễ import |

---

**🎯 Quy tắc vàng:** Nếu nghi ngờ, hãy tạo folder! Sau này dễ mở rộng và maintain hơn.
