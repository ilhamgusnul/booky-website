# Booky — Project Structure

Struktur folder mengikuti **feature-based architecture** dengan pemisahan concern yang jelas.

```
src/
├── app/                        # App-level setup
│   ├── App.tsx                 # Root component + Router
│   ├── main.tsx                # Entry point (ReactDOM)
│   ├── store.ts                # Redux store configuration
│   └── queryClient.ts          # TanStack Query client setup
│
├── routes/                     # Route definitions
│   ├── index.tsx               # Route config (createBrowserRouter)
│   ├── ProtectedRoute.tsx      # Auth guard: redirect ke /login jika belum login
│   ├── AdminRoute.tsx          # Admin guard: redirect ke /home jika bukan admin
│   └── GuestRoute.tsx          # Redirect ke Home/Dashboard jika sudah login
│
├── features/                   # Feature modules (core logic)
│   ├── auth/
│   │   ├── api/
│   │   ├── slices/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx
│   │   │   └── RegisterPage.tsx
│   │   ├── schemas.ts              # Zod schemas (loginSchema, registerSchema)
│   │   └── types.ts
│   │
│   ├── books/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── HomePage.tsx
│   │   │   ├── SearchPage.tsx
│   │   │   ├── CategoryPage.tsx
│   │   │   ├── BookDetailPage.tsx
│   │   │   └── BookByAuthorPage.tsx
│   │   └── types.ts
│   │
│   ├── authors/
│   │   ├── api/
│   │   ├── components/
│   │   └── types.ts
│   │
│   ├── categories/
│   │   ├── api/
│   │   ├── components/
│   │   └── types.ts
│   │
│   ├── reviews/
│   │   ├── api/
│   │   ├── components/
│   │   ├── schemas.ts              # Zod schemas (createReviewSchema)
│   │   └── types.ts
│   │
│   ├── loans/
│   │   ├── api/
│   │   ├── components/
│   │   └── types.ts
│   │
│   ├── cart/
│   │   ├── api/
│   │   ├── slices/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── CartPage.tsx
│   │   │   ├── CheckoutPage.tsx
│   │   │   └── SuccessPage.tsx
│   │   ├── schemas.ts              # Zod schemas (borrowFormSchema)
│   │   └── types.ts
│   │
│   └── profile/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   │   └── ProfilePage.tsx
│   │   ├── schemas.ts              # Zod schemas (updateProfileSchema)
│   │   └── types.ts
│   │
│   └── admin/
│       ├── api/
│       ├── components/
│       ├── pages/
│       │   ├── DashboardPage.tsx
│       │   ├── AddBookPage.tsx
│       │   ├── EditBookPage.tsx
│       │   └── PreviewBookPage.tsx
│       ├── schemas.ts              # Zod schemas (bookFormSchema)
│       └── types.ts
│
├── store/                      # Redux slice exports
│   ├── slices/
│   └── hooks.ts                # useAppDispatch, useAppSelector (typed)
│
├── components/                 # Shared / reusable UI components
│   ├── ui/                     # shadcn/ui components (auto-generated)
│   └── shared/                 # Custom shared components
│       └── Navbar.tsx           # Header: search, cart badge, profile dropdown
│
├── hooks/                      # Custom hooks (global)
│   └── useDebounce.ts
│
├── lib/                        # Utilities & config
│   ├── axios.ts                # Axios instance + interceptor (attach token)
│   ├── queryKeys.ts            # TanStack Query key constants
│   ├── utils.ts                # cn(), formatDate(), truncateText()
│   └── constants.ts            # API_BASE_URL, DURATIONS, etc.
│
├── types/                      # Global / shared types
│   ├── api.ts                  # ApiResponse<T>, PaginatedResponse<T>
│   └── index.ts                # Re-exports
│
└── styles/
    ├── globals.css              # Tailwind directives + custom CSS vars
    └── index.css                # Entry CSS
```

---

## Penjelasan Arsitektur

### Feature-Based Structure

Setiap **feature** berisi semua yang dibutuhkan secara mandiri:

```
features/{feature}/
├── api/          → TanStack Query hooks (server state)
├── slices/       → Redux slices (client state, jika ada)
├── components/   → UI components spesifik feature
├── pages/        → Page-level components (dipasang di router)
├── schemas.ts    → Zod validation schemas + inferred form types (jika ada form input)
└── types.ts      → TypeScript interfaces untuk API response/request contracts
```

> **Catatan `schemas.ts` vs `types.ts`:**
> - `types.ts` — murni interface/type untuk kontrak API (response & request payload)
> - `schemas.ts` — Zod schema untuk validasi form + `z.infer` types. Hanya dibuat di feature yang memiliki **form input user** (auth, reviews, profile, cart, admin)

---

### Alur Import (Dependency Rule)

```
pages → components → hooks/api → slices → lib → types
  ↓         ↓            ↓          ↓       ↓
  └─────────┴────────────┴──────────┴───────┘
                    ↓
              components/ui (shadcn)
```

| Layer          | Boleh Import Dari                  | Tidak Boleh Import Dari         |
| -------------- | ---------------------------------- | ------------------------------- |
| `pages/`       | Semua layer di bawahnya            | Feature lain secara langsung    |
| `components/`  | `hooks/`, `lib/`, `types/`, `ui/`  | `pages/`, `slices/`             |
| `api/` (hooks) | `lib/axios`, `types/`, `queryKeys` | `components/`, `pages/`         |
| `slices/`      | `types/`                           | `api/`, `components/`, `pages/` |
| `lib/`         | `types/` saja                      | Semua yang lain                 |

---

### Konvensi Penamaan

| Jenis              | Konvensi                   | Contoh                                  |
| ------------------ | -------------------------- | --------------------------------------- |
| **Komponen**       | PascalCase                 | `BookCard.tsx`, `LoginForm.tsx`         |
| **Hook**           | camelCase + prefix `use`   | `useBooks.ts`, `useDebounce.ts`         |
| **Slice**          | camelCase + suffix `Slice` | `authSlice.ts`, `uiSlice.ts`            |
| **Type/Interface** | PascalCase                 | `Book`, `LoginRequest`                  |
| **Util function**  | camelCase                  | `formatDate()`, `cn()`                  |
| **Constant**       | UPPER_SNAKE_CASE           | `API_BASE_URL`, `QUERY_KEYS`            |
| **Folder**         | kebab-case atau camelCase  | `features/books/`, `components/shared/` |

---

### File Penting

| File                        | Fungsi                                                                                        |
| --------------------------- | --------------------------------------------------------------------------------------------- |
| `app/store.ts`              | Combine semua reducers (`authSlice`, `uiSlice`, `cartSlice`, `checkoutSlice`)                 |
| `app/queryClient.ts`        | Setup `QueryClient` (staleTime, retry, defaults)                                              |
| `lib/axios.ts`              | Axios instance dengan `baseURL` dan interceptor untuk attach `Authorization: Bearer {token}`  |
| `lib/queryKeys.ts`          | Object centralizing semua query keys agar mudah invalidasi                                    |
| `store/hooks.ts`            | Typed hooks: `useAppDispatch`, `useAppSelector` (menghindari raw `useDispatch`/`useSelector`) |
| `routes/ProtectedRoute.tsx` | Cek `isAuthenticated` → redirect ke `/login` jika belum login                                 |
| `routes/AdminRoute.tsx`     | Cek `user.role === 'ADMIN'` → redirect ke `/home` jika bukan admin                            |
