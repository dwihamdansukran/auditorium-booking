# Design System — FMIPA USK Auditorium Booking

Dokumen ini adalah panduan desain resmi untuk seluruh halaman dan komponen di proyek **Sistem Informasi Peminjaman Multipurpose Auditorium FMIPA USK**.

---

## 1. Color Palette

### Primary (Blue — Academic & Trust)
| Token | Hex | Usage |
|---|---|---|
| `primary-50` | `#f0f7ff` | Background highlight |
| `primary-100` | `#e0efff` | Hover backgrounds |
| `primary-200` | `#baddff` | Borders, rings |
| `primary-300` | `#7cc2ff` | Icons inactive |
| `primary-400` | `#36a3ff` | Icons active |
| `primary-500` | `#0c85f1` | Links, secondary buttons |
| `primary-600` | `#0068d6` | **Primary button**, CTA |
| `primary-700` | `#0052ab` | Button hover |
| `primary-800` | `#04478d` | Dark accents |
| `primary-900` | `#0a3c74` | Headings, bold text |
| `primary-950` | `#07264d` | Dark mode headings |

### Accent (Purple — Highlights & Gradients)
| Token | Hex | Usage |
|---|---|---|
| `accent-400` | `#e879f9` | Gradient end |
| `accent-500` | `#d946ef` | Feature highlights |
| `accent-600` | `#c026d3` | Gradient in text |

### Surface (Slate — Neutral / Text)
| Token | Hex | Usage |
|---|---|---|
| `surface-50` | `#f8fafc` | Page background (light) |
| `surface-100` | `#f1f5f9` | Card background alt |
| `surface-200` | `#e2e8f0` | Borders |
| `surface-300` | `#cbd5e1` | Disabled text |
| `surface-400` | `#94a3b8` | Placeholder text |
| `surface-500` | `#64748b` | Body text secondary |
| `surface-600` | `#475569` | Body text |
| `surface-700` | `#334155` | Labels |
| `surface-800` | `#1e293b` | Body text primary |
| `surface-900` | `#0f172a` | Headings |
| `surface-950` | `#020617` | Dark mode background |

### Status Colors
| Status | Background | Text | Border |
|---|---|---|---|
| Pending | `yellow-100` | `yellow-800` | `yellow-300` |
| Approved | `green-100` | `green-800` | `green-300` |
| Rejected | `red-100` | `red-800` | `red-300` |
| Waiting Payment | `blue-100` | `blue-800` | `blue-300` |
| Waiting Verification | `blue-100` | `blue-800` | `blue-300` |
| Completed | `purple-100` | `purple-800` | `purple-300` |

---

## 2. Typography

### Font Families
- **Body**: `Inter` (Google Fonts) — clean, modern, highly readable
- **Display/Headings**: `Plus Jakarta Sans` (Google Fonts) — premium, geometric

### Scale
| Element | Font | Size | Weight | Tailwind |
|---|---|---|---|---|
| H1 (Hero) | Display | 48px / 3rem | 800 | `font-display text-5xl font-extrabold` |
| H2 (Section) | Display | 36px / 2.25rem | 700 | `font-display text-4xl font-bold` |
| H3 (Card title) | Display | 24px / 1.5rem | 600 | `font-display text-2xl font-semibold` |
| H4 (Sub-heading) | Sans | 20px / 1.25rem | 600 | `text-xl font-semibold` |
| Body | Sans | 16px / 1rem | 400 | `text-base` |
| Body Small | Sans | 14px / 0.875rem | 400 | `text-sm` |
| Caption | Sans | 12px / 0.75rem | 500 | `text-xs font-medium` |

---

## 3. Component Styles

### Buttons
```
.btn-primary   → Blue bg, white text, shadow on hover, scale-down on active
.btn-secondary → Light gray bg, dark text, subtle hover
.btn-danger    → Red bg, white text, for delete/reject
.btn-ghost     → Transparent bg, subtle hover
```
Semua button menggunakan `rounded-xl`, `transition-all`, dan `active:scale-[0.97]`.

### Inputs
```
.input       → Rounded-xl, border surface-200, focus ring primary
.input-error → Red border, red focus ring
```
Dengan icon di sisi kiri menggunakan `absolute positioning`.

### Cards
```
.card        → bg-white, rounded-2xl, border surface-100, shadow-card, hover:shadow-card-hover
.glass-card  → bg-white/70, backdrop-blur-md, border white/20, shadow-glass
.stat-card   → card + p-6 + flex-col
```

### Badges (Status)
```
.badge-pending   → Yellow
.badge-approved  → Green
.badge-rejected  → Red
.badge-waiting   → Blue
.badge-completed → Purple
```

---

## 4. Layout Guidelines

### Breakpoints
| Name | Min Width | Usage |
|---|---|---|
| `sm` | 640px | Mobile landscape |
| `md` | 768px | Tablet |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Wide desktop |
| `2xl` | 1536px | Ultra-wide |

### Grid System
- **Landing page sections**: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Admin dashboard**: Sidebar (w-64) + Main content area
- **Cards grid**: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6`

### Spacing
- Section padding: `py-16 lg:py-24`
- Card padding: `p-6`
- Between sections: `space-y-16`
- Between form elements: `space-y-5`

---

## 5. Visual Effects

### Glassmorphism
```css
bg-white/70 backdrop-blur-md border border-white/20 rounded-2xl shadow-glass
```
Digunakan pada: Login card, Modal overlays, Floating elements

### Mesh Gradient Background
```css
.bg-mesh → radial-gradient blobs of primary & accent at different positions
```
Digunakan pada: Login page, Hero section background

### Decorative Blobs
```jsx
<div className="absolute -top-32 -left-32 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl" />
```
Digunakan sebagai elemen dekoratif di latar belakang halaman utama.

### Text Gradient
```css
.text-gradient → bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-accent-600
```
Digunakan pada: Hero title, Feature highlights

---

## 6. Animations

| Name | Duration | Usage |
|---|---|---|
| `animate-fade-in` | 0.5s | Page load |
| `animate-slide-up` | 0.5s | Cards appearing on scroll |
| `animate-slide-down` | 0.3s | Dropdowns, alerts |
| `animate-scale-in` | 0.3s | Modals, login card |
| `animate-pulse-slow` | 3s | Subtle attention |
| `animate-shimmer` | 2s | Skeleton loading |

### Hover Micro-interactions
- Buttons: `hover:shadow-lg hover:shadow-primary-600/25`
- Cards: `hover:shadow-card-hover` (transition-shadow 300ms)
- Links: `hover:text-primary-600 transition-colors`
- Scale: `active:scale-[0.97]`

---

## 7. Dark Mode

Diaktifkan menggunakan class `dark` pada `<html>`.

| Element | Light | Dark |
|---|---|---|
| Page bg | `bg-white` / `bg-surface-50` | `bg-surface-950` |
| Card bg | `bg-white` | `bg-surface-800` |
| Glass card bg | `bg-white/70` | `bg-surface-800/70` |
| Text primary | `text-surface-800` | `text-surface-100` |
| Text secondary | `text-surface-500` | `text-surface-400` |
| Borders | `border-surface-200` | `border-surface-700` |
| Input bg | `bg-white` | `bg-surface-800` |

---

## 8. Page-Specific Design

### Landing Page
- **Hero**: Full-width, bg-mesh, text-gradient title, large CTA button, decorative blobs
- **Info Section**: 2-column grid (image + text), icon highlights
- **Kapasitas**: Centered stat cards with icons
- **Fasilitas**: Icon grid (3-4 columns), hover effects
- **Paket Harga**: 3 pricing cards (Lingkup FMIPA, Dalam USK, Luar USK), featured card highlighted
- **FAQ**: Accordion-style with smooth slide-down animation

### Login Page
- Centered glass-card on bg-mesh
- Gradient icon branding di atas
- Email & Password fields dengan icon
- Show/hide password toggle
- Loading spinner pada submit
- Error alert dengan slide-down animation

### Admin Dashboard
- **Sidebar**: Fixed left, w-64, dark surface-900 bg, nav icons + text
- **Header**: Sticky top, admin name, logout button
- **Content**: Stat cards grid → Chart area → Data table
- **Tables**: Striped rows, hover highlight, action buttons

### Booking Calendar
- FullCalendar wrapped in card
- Warna events sesuai status (green=available, red=booked, yellow=pending)
- Click event → modal detail

### Booking Form
- Multi-section form in glass-card
- Step indicator (optional)
- React Hook Form validation
- Success/error feedback setelah submit

---

## 9. Loading & Empty States

### Loading States
- **Skeleton loader**: `.skeleton` class dengan shimmer animation
- **Spinner**: `animate-spin rounded-full border-[3px] border-primary-200 border-t-primary-600`
- **Full page**: Centered spinner + "Memuat..." text

### Empty States
- Centered illustration/icon
- Title: "Belum ada data"
- Description: Brief explanation
- CTA button jika applicable

### Error States
- Red alert box dengan `AlertCircle` icon
- Clear error message
- Retry/back action

---

## 10. Iconography

Menggunakan **Lucide React** sebagai icon library utama.

| Context | Icons |
|---|---|
| Navigation | `Home`, `Calendar`, `FileText`, `Settings`, `LogOut` |
| Auth | `Lock`, `Mail`, `Eye`, `EyeOff`, `Building2` |
| Actions | `Plus`, `Edit`, `Trash2`, `Check`, `X` |
| Status | `Clock`, `CheckCircle`, `XCircle`, `AlertCircle` |
| Data | `BarChart3`, `TrendingUp`, `Download`, `Upload` |

---

## 11. File Structure (Design Assets)

```
client/src/
├── index.css           ← Global styles, Tailwind layers, component classes
├── assets/             ← Static images, logos
├── components/
│   ├── ui/             ← Button, Input, Badge, Card, Modal, Spinner
│   ├── layout/         ← Navbar, Sidebar, Footer, AdminLayout
│   └── shared/         ← StatusBadge, EmptyState, LoadingState
```

---

## 12. Responsive Priorities

1. **Mobile-first**: Desain dimulai dari layar kecil
2. **Touch-friendly**: Minimum tap target 44×44px
3. **Readable**: Font minimum 14px pada mobile
4. **Navigation**: Hamburger menu pada mobile, sidebar collapse pada tablet
