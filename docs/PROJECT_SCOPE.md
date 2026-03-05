# Booky — Project Scope

**Tujuan:** Membuat **Library Web App** yang bisa login, lihat daftar buku, pinjam, review, dan cek riwayat.

API: [Swagger Docs](https://library-backend-production-b9cf.up.railway.app/api)
Spesifikasi Endpoint: [API_SPEC.md](./API_SPEC.md)

---

## Tech Stack Wajib

- **React + TypeScript**: framework + type safety
- **Tailwind CSS**: styling cepat
- **shadcn/ui**: komponen siap pakai
- **Redux Toolkit**: simpan token, filter, cart, UI state
- **TanStack Query**: fetching + caching data
- **Optimistic UI**: UX cepat (stok langsung berkurang saat pinjam)
- **Day.js**: format tanggal
- **(Opsional)** Framer Motion: animasi transisi

---

## Role-Based Access

| Role      | Akses                                                                                 | Redirect setelah Login |
| --------- | ------------------------------------------------------------------------------------- | ---------------------- |
| **Guest** | Login, Register, halaman publik (Home, Search, Detail Book, Category, Book by Author) | —                      |
| **User**  | Semua halaman Guest + Cart, Checkout, Success, Profile (3 tabs)                       | `/home`                |
| **Admin** | Hanya Dashboard (3 tabs) + Add/Edit/Preview Book                                      | `/admin/dashboard`     |

---

## Halaman & Fitur Detail

### Guest & User Pages

#### 1. Login
- Form login (email + password) → simpan token
- Redirect berdasarkan role: User → `/home`, Admin → `/admin/dashboard`
- **Endpoint**: `POST /api/auth/login`

#### 2. Register
- Form register (name, email, phone, password)
- **Endpoint**: `POST /api/auth/register`

#### 3. Home
- **Header**: SearchBar, Cart icon (badge), Dropdown Profile
  - Jika belum login: tombol Login / Register
  - Jika sudah login: Profile, Borrowed List, Reviews, Logout
  - Navigasi dropdown: Profile → `/profile`, Borrowed List → `/profile?tab=borrowed`, Reviews → `/profile?tab=reviews`
- **Hero Carousel**: Banner promosi / highlight buku
- **Category Points**: Navigasi ke halaman Search dengan filter kategori terpilih
- **Recommendation Section**: 10 buku + tombol Load More (fetch 10 lagi)
- **Popular Authors**: 4 author cards
- **Endpoint**: `GET /api/books/recommend`, `GET /api/authors/popular`, `GET /api/categories`

#### 4. Search
- Sama dengan Category Page (filter + list buku) tapi tanpa pre-selected category
- **Endpoint**: `GET /api/books`

#### 5. Detail Book
- **Info Book Section**: Breadcrumbs, info buku lengkap, CTA button "Add to Cart" dan "Borrow Book"
- **Review Section**: 6 review + tombol Load More
- **Related Books Section**: 5 buku rekomendasi (berdasarkan kategori yang sama)
- **Endpoint**: `GET /api/books/{id}`, `GET /api/reviews/book/{bookId}`, `GET /api/books/recommend?categoryId=`, `POST /api/reviews`, `POST /api/cart/items`, `POST /api/loans`

#### 6. Category
- **Sidebar**: Filter by category & rating
- **Main Section**: List buku berdasarkan filter aktif
- **Endpoint**: `GET /api/books?categoryId=`, `GET /api/categories`

#### 7. Book by Author
- **Author Profile**: Avatar, name, total buku
- **Book List Section**: List buku berdasarkan author + pagination
- **Endpoint**: `GET /api/authors/{id}/books`

#### 8. Cart 🔒 User
- **Cart List Section**: List semua buku di cart + combo box (select/deselect)
- **Sidebar (Loan Summary)**: Total buku terpilih + tombol "Borrow Book"
- **Endpoint**: `GET /api/cart`, `DELETE /api/cart/items/{itemId}`, `DELETE /api/cart`

#### 9. Checkout 🔒 User
- **User Information**: Name, email, phone
- **Book List**: Daftar buku yang akan dipinjam
- **Complete Your Borrow**: Borrow date, borrow duration, return date (auto-calculated), tombol "Confirm & Borrow"
- **Endpoint**: `GET /api/cart/checkout`, `POST /api/loans/from-cart`

#### 10. Success 🔒 User
- Halaman konfirmasi setelah checkout berhasil
- **Endpoint**: — (client-side only)

#### 11. Profile Page (3 Tabs) 🔒 User

**Tab 1: Profile**
- Avatar, name, email, no handphone
- Tombol "Update Profile"
- **Endpoint**: `GET /api/me`, `PATCH /api/me`

**Tab 2: Borrowed List**
- Search borrowed books
- Status filter tab: All, Active, Returned, Overdue
- Book list (3 buku per load): info buku, status badge, due date, tombol "Give Review" (modal: isi rating + deskripsi review), Load More button
- **Endpoint**: `GET /api/me/loans`, `POST /api/reviews`

**Tab 3: Reviews**
- Search reviews
- List review pada buku yang sudah di-review
- **Endpoint**: `GET /api/me/reviews`, `DELETE /api/reviews/{id}`

---

### Admin Pages 🔒 Admin

#### 12. Admin Dashboard (3 Tabs)

**Tab 1: Borrowed List**
- Search
- Status filter: All, Active, Returned, Overdue
- List buku: informasi buku, due date, borrower's name
- **Endpoint**: `GET /api/admin/loans`

**Tab 2: User List**
- Search user
- Table user — Header: No, Name, No HP, Email, CreatedAt. Footer: "Showing x to x of x entries", pagination button
- **Endpoint**: `GET /api/admin/users`

**Tab 3: Book List**
- Tombol "Add Book" → navigasi ke halaman Add Book
- Search books
- Status filter
- List buku + tombol Preview (preview page), Edit (edit page), Delete (modal konfirmasi)
- **Endpoint**: `GET /api/admin/books`, `DELETE /api/books/{id}`

#### 13. Add Book 🔒 Admin
- Form: title, author, category, number of pages, description, cover image (preview cover + drag & drop)
- **Endpoint**: `POST /api/books`, `GET /api/authors`, `GET /api/categories`

#### 14. Edit Book 🔒 Admin
- Form sama dengan Add Book tapi pre-filled data buku
- **Endpoint**: `GET /api/books/{id}`, `PUT /api/books/{id}`

#### 15. Preview Book 🔒 Admin
- Detail buku (read-only)
- **Endpoint**: `GET /api/books/{id}`

---

## Manajemen State

> **Prinsip:** Redux Toolkit mengelola **client state** (data yang hidup di browser saja).
> TanStack Query mengelola **server state** (data yang di-fetch dari API dan di-cache).

### Redux Toolkit — Client State

#### `authSlice`

| State             | Tipe                                | Keterangan                                      |
| ----------------- | ----------------------------------- | ----------------------------------------------- |
| `token`           | `string \| null`                    | JWT dari login, disimpan juga di `localStorage` |
| `user`            | `{ id, name, email, role } \| null` | Data user yang sedang login                     |
| `isAuthenticated` | `boolean`                           | Derived dari `token !== null`                   |

| Action                            | Trigger                                       |
| --------------------------------- | --------------------------------------------- |
| `setCredentials({ token, user })` | Setelah login/register berhasil               |
| `logout()`                        | Klik logout → clear token + redirect ke Login |
| `hydrateAuth()`                   | App mount → baca token dari `localStorage`    |

Halaman: **Semua** (auth guard, Navbar avatar, conditional render)

---

#### `uiSlice`

| State                 | Tipe             | Keterangan                  |
| --------------------- | ---------------- | --------------------------- |
| `searchQuery`         | `string`         | Kata kunci pencarian buku   |
| `selectedCategoryId`  | `number \| null` | Filter kategori aktif       |
| `selectedAuthorId`    | `number \| null` | Filter author aktif         |
| `minRating`           | `number \| null` | Filter rating minimal (1-5) |
| `sortBy`              | `string`         | Urutan (rating/popular)     |
| `currentPage`         | `number`         | Halaman pagination aktif    |
| `isMobileSidebarOpen` | `boolean`        | Toggle sidebar di mobile    |

| Action                  | Trigger                          |
| ----------------------- | -------------------------------- |
| `setSearch(query)`      | User mengetik di search bar      |
| `setCategory(id)`       | User klik chip/filter kategori   |
| `setAuthor(id)`         | User klik filter author          |
| `setRating(min)`        | User pilih rating filter         |
| `setSortBy(mode)`       | User pilih sorting               |
| `setPage(page)`         | User klik pagination / load more |
| `resetFilters()`        | User klik "Clear All"            |
| `toggleMobileSidebar()` | User klik hamburger menu         |

Halaman: **Home, Search, Category, Book by Author**

---

#### `cartSlice`

| State       | Tipe                              | Keterangan                                          |
| ----------- | --------------------------------- | --------------------------------------------------- |
| `items[]`   | `{ bookId, title, coverImage }[]` | List buku di keranjang (optimistic, sync ke server) |
| `cartCount` | `number`                          | Jumlah item untuk badge di Navbar                   |

| Action                                   | Trigger                                         |
| ---------------------------------------- | ----------------------------------------------- |
| `addItem({ bookId, title, coverImage })` | User klik "Add to Cart" di Detail Book          |
| `removeItem(bookId)`                     | User klik hapus di Cart                         |
| `clearCart()`                            | Setelah checkout berhasil / klik "Clear"        |
| `syncFromServer(items[])`                | Setelah `useCart` fetch berhasil → sinkronisasi |

Halaman: **Detail Book, Cart, Checkout, Navbar (badge)**

---

#### `checkoutSlice`

| State             | Tipe           | Keterangan                       |
| ----------------- | -------------- | -------------------------------- |
| `selectedItemIds` | `number[]`     | Item yang dipilih untuk checkout |
| `borrowDuration`  | `3 \| 5 \| 10` | Durasi pinjam (hari)             |
| `borrowDate`      | `string`       | Tanggal mulai pinjam             |

| Action                    | Trigger                                 |
| ------------------------- | --------------------------------------- |
| `setSelectedItems(ids[])` | User centang/uncentang item di Checkout |
| `setDuration(days)`       | User pilih durasi pinjam                |
| `setBorrowDate(date)`     | User pilih tanggal pinjam               |
| `resetCheckout()`         | Setelah checkout berhasil               |

Halaman: **Checkout, Success**

---

### TanStack Query — Server State

**Queries — User (`useQuery`)**

| Hook                  | Endpoint                               | Halaman                                               |
| --------------------- | -------------------------------------- | ----------------------------------------------------- |
| `useBooks`            | `GET /api/books`                       | Search, Category                                      |
| `useBookDetail`       | `GET /api/books/{id}`                  | Detail Book, Admin Preview/Edit                       |
| `useRecommendedBooks` | `GET /api/books/recommend`             | Home                                                  |
| `useRelatedBooks`     | `GET /api/books/recommend?categoryId=` | Detail Book (Related)                                 |
| `useAuthors`          | `GET /api/authors`                     | Admin Add/Edit Book (dropdown)                        |
| `usePopularAuthors`   | `GET /api/authors/popular`             | Home                                                  |
| `useBooksByAuthor`    | `GET /api/authors/{id}/books`          | Book by Author                                        |
| `useCategories`       | `GET /api/categories`                  | Home, Search (filter), Admin Add/Edit Book (dropdown) |
| `useMyProfile`        | `GET /api/me`                          | Profile                                               |
| `useMyLoans`          | `GET /api/me/loans`                    | Borrowed List (Profile Tab 2)                         |
| `useMyReviews`        | `GET /api/me/reviews`                  | Reviews (Profile Tab 3)                               |
| `useBookReviews`      | `GET /api/reviews/book/{bookId}`       | Detail Book                                           |
| `useCart`             | `GET /api/cart`                        | Cart, Navbar (badge)                                  |
| `useCheckoutPayload`  | `GET /api/cart/checkout`               | Checkout                                              |

**Queries — Admin (`useQuery`)**

| Hook            | Endpoint               | Halaman                         |
| --------------- | ---------------------- | ------------------------------- |
| `useAdminLoans` | `GET /api/admin/loans` | Dashboard Tab 1 (Borrowed List) |
| `useAdminUsers` | `GET /api/admin/users` | Dashboard Tab 2 (User List)     |
| `useAdminBooks` | `GET /api/admin/books` | Dashboard Tab 3 (Book List)     |

**Mutations — User (`useMutation`)**

| Hook                | Endpoint                          | Halaman       | Optimistic?      |
| ------------------- | --------------------------------- | ------------- | ---------------- |
| `useLogin`          | `POST /api/auth/login`            | Login         | ❌                |
| `useRegister`       | `POST /api/auth/register`         | Register      | ❌                |
| `useUpdateProfile`  | `PATCH /api/me`                   | Profile       | ❌                |
| `useBorrowBook`     | `POST /api/loans`                 | Detail Book   | ✅ stok berkurang |
| `useBorrowFromCart` | `POST /api/loans/from-cart`       | Checkout      | ✅ cart kosong    |
| `useReturnBook`     | `PATCH /api/loans/{id}/return`    | Borrowed List | ✅ status berubah |
| `useCreateReview`   | `POST /api/reviews`               | Detail Book   | ✅ review muncul  |
| `useDeleteReview`   | `DELETE /api/reviews/{id}`        | Reviews       | ✅ review hilang  |
| `useAddToCart`      | `POST /api/cart/items`            | Detail Book   | ✅ badge +1       |
| `useRemoveFromCart` | `DELETE /api/cart/items/{itemId}` | Cart          | ✅ item hilang    |
| `useClearCart`      | `DELETE /api/cart`                | Cart          | ✅ cart kosong    |

**Mutations — Admin (`useMutation`)**

| Hook            | Endpoint                 | Halaman         | Optimistic?   |
| --------------- | ------------------------ | --------------- | ------------- |
| `useCreateBook` | `POST /api/books`        | Add Book        | ❌             |
| `useUpdateBook` | `PUT /api/books/{id}`    | Edit Book       | ❌             |
| `useDeleteBook` | `DELETE /api/books/{id}` | Dashboard Tab 3 | ✅ book hilang |

### Local Component State (useState)

> State yang **tidak perlu persist** saat pindah halaman — cukup `useState` di komponen.

**User — ProfilePage.tsx**

| State       | Tipe                                   | Keterangan                |
| ----------- | -------------------------------------- | ------------------------- |
| `activeTab` | `'profile' \| 'borrowed' \| 'reviews'` | Tab aktif di Profile Page |

**User — BorrowedListTab.tsx**

| State              | Tipe                                           | Keterangan             |
| ------------------ | ---------------------------------------------- | ---------------------- |
| `loanStatusFilter` | `'all' \| 'active' \| 'returned' \| 'overdue'` | Filter status pinjaman |
| `loanSearchQuery`  | `string`                                       | Search borrowed books  |

**User — ReviewsTab.tsx**

| State               | Tipe     | Keterangan     |
| ------------------- | -------- | -------------- |
| `reviewSearchQuery` | `string` | Search reviews |

**Admin — DashboardPage.tsx**

| State       | Tipe                               | Keterangan             |
| ----------- | ---------------------------------- | ---------------------- |
| `activeTab` | `'borrowed' \| 'users' \| 'books'` | Tab aktif di Dashboard |

**Admin — AdminBorrowedTab.tsx**

| State              | Tipe                                           | Keterangan             |
| ------------------ | ---------------------------------------------- | ---------------------- |
| `loanStatusFilter` | `'all' \| 'active' \| 'returned' \| 'overdue'` | Filter status pinjaman |
| `loanSearchQuery`  | `string`                                       | Search borrowed books  |

**Admin — AdminUserListTab.tsx**

| State             | Tipe     | Keterangan               |
| ----------------- | -------- | ------------------------ |
| `userSearchQuery` | `string` | Search user              |
| `currentPage`     | `number` | Pagination halaman aktif |

**Admin — AdminBookListTab.tsx**

| State              | Tipe     | Keterangan         |
| ------------------ | -------- | ------------------ |
| `bookSearchQuery`  | `string` | Search books       |
| `bookStatusFilter` | `string` | Filter status buku |

---

### Custom Hooks

| Hook          | Dipakai pada Fitur                                                           |
| ------------- | ---------------------------------------------------------------------------- |
| `useDebounce` | Search (Home/Category), Borrowed List search, Reviews search, Admin searches |

### Optimistic Update Strategy

| Aksi User                                         | Cache yang Diupdate                                      | Cara                                                                |
| ------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------- |
| Pinjam buku                                       | `useBookDetail`                                          | `availableCopies - 1`                                               |
| Tambah review (Detail Book / Borrowed List modal) | `useBookReviews` + `useBookDetail` + `useMyReviews`      | Prepend review ke list, `reviewCount + 1`, invalidate my reviews    |
| Hapus review (Reviews tab)                        | `useMyReviews` + `useBookReviews` + `useBookDetail`      | Filter review dari list, invalidate book reviews, `reviewCount - 1` |
| Add to cart                                       | `useCart` + `cartSlice`                                  | Append item + badge +1                                              |
| Remove from cart                                  | `useCart` + `cartSlice`                                  | Filter item + badge -1                                              |
| Checkout                                          | `useCart` + `useMyLoans` + `cartSlice` + `checkoutSlice` | Clear cart, invalidate loans, reset checkout                        |
| Return book                                       | `useMyLoans`                                             | Update status → RETURNED                                            |
| Delete book (Admin)                               | `useAdminBooks`                                          | Filter book dari list                                               |

---

## UX / UI Guideline

- Pakai **shadcn/ui** untuk konsistensi
- Tailwind untuk layout responsive
- Tambahkan loading + error state di semua halaman
- Pakai toast/snackbar untuk feedback sukses/gagal
- Format tanggal dengan **Day.js**

---

## Flow Utama

1. **Login/Register** → simpan token
2. **Browse Books** → filter/search → klik detail
3. **Pinjam Buku** → stok berkurang (optimistic)
4. **Tambah Review** → langsung muncul
5. **My Loans** → cek status & due date
6. **My Profile** → update profil, lihat statistik
7. **Admin All Feature**

---

## Definition of Done

- [ ] Login & register berjalan
- [ ] List buku tampil + bisa filter/search
- [ ] Detail buku & review tampil
- [ ] Pinjam buku bisa → stok berkurang
- [ ] Daftar pinjaman user tampil
- [ ] Review bisa ditambah/hapus
- [ ] Semua request yang butuh token → dicek
- [ ] UI rapi, responsive, ada loading/error state

---

## Tips

- Kerjakan **step-by-step** → auth → list → detail → loans → profile
- Commit per feature biar progress mudah dicek
- Mulai dari desain sederhana → baru polish UI
- Bisa deploy ke Vercel supaya semua bisa coba
