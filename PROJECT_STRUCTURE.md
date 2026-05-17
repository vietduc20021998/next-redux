# Project Structure

Cấu trúc dự án theo Production-Ready App Router Blueprint từ Magic UI

## Thư mục chính

```
my-app/
├── app/                    # Next.js App Router - Routes, layouts, API endpoints
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── (marketing)/       # Route group example (không tạo URL)
│
├── components/            # Reusable React components
│   └── ui/               # UI primitives (Button, Input, Modal, etc.)
│
├── lib/                   # Utility functions & helpers
│   └── utils.ts         # Common utility functions
│
├── hooks/                # Custom React hooks
│   └── .gitkeep         # Add custom hooks here
│
├── styles/              # Global styles
│   └── globals.css      # Global CSS & Tailwind config
│
├── public/              # Static assets (images, fonts)
│
├── tsconfig.json        # TypeScript config with path aliases
├── next.config.ts       # Next.js config
├── eslint.config.mjs    # ESLint config
├── postcss.config.mjs   # PostCSS config
└── package.json         # Dependencies
```

## Path Aliases (tsconfig.json)

```typescript
@/components/* → components/*
@/lib/*       → lib/*
@/hooks/*     → hooks/*
@/styles/*    → styles/*
@/app/*       → app/*
```

### Ví dụ sử dụng:
```typescript
// ❌ Tránh relative imports
import Button from '../../../components/ui/Button'

// ✅ Dùng path aliases
import Button from '@/components/ui/Button'
```

## Các thư mục chuyên dụng trong /app

### Private Folders (Prefix `_`)
- `_components` - Components chỉ dùng trong route này
- `_lib` - Logic riêng cho feature này

```
app/(auth)/
├── sign-in/page.tsx
├── sign-up/page.tsx
└── _components/
    ├── SignInForm.tsx
    └── SignUpForm.tsx
```

### Route Groups (Parentheses)
- `(marketing)` - Marketing pages
- `(app)` - App pages
- `(admin)` - Admin pages

```
app/(marketing)/
├── about/page.tsx
├── blog/[slug]/page.tsx
└── pricing/page.tsx

app/(app)/
├── dashboard/page.tsx
└── settings/page.tsx
```

## Hướng dẫn sử dụng

1. **UI Components**: Đặt tại `/components/ui` hoặc `/components`
2. **Utils & Helpers**: Đặt tại `/lib`
3. **Custom Hooks**: Đặt tại `/hooks`
4. **Global Styles**: Đặt tại `/styles/globals.css`, import trong `app/layout.tsx`
5. **Static Assets**: Đặt tại `/public`

## Tiếp theo (Optional)

Để hoàn thiện setup:

1. **ESLint + Prettier**: Cấu hình tự động formatting
2. **Shadcn/UI**: Thêm component library
   ```bash
   npx shadcn-ui@latest init
   ```
3. **Redux/Zustand**: Nếu cần state management
4. **API Routes**: Đặt tại `/app/api/*`
