```
src/
│
├── app/                      # Next.js App Router
│   ├── layout.js
│   ├── page.js
│   ├── globals.css
│
│   ├── (auth)/              # Route grouping (clean URLs)
│   │   ├── login/page.js
│   │   └── register/page.js
│
│   ├── (dashboard)/         # Protected routes
│   │   ├── dashboard/page.js
│   │
│   │   ├── products/
│   │   │   ├── page.js
│   │   │   ├── [id]/page.js
│   │   │   ├── create/page.js
│   │   │   └── edit/[id]/page.js
│   │   │
│   │   ├── inventory/
│   │   │   ├── page.js
│   │   │
│   │   └── orders/
│   │       ├── page.js
│
│   └── api/                 # Optional (if not using Supabase fully)
│       └── products/route.js
│
├── components/              # UI Components
│   ├── ui/                  # Button, Input, Modal
│   ├── layout/              # Navbar, Sidebar
│   ├── forms/               # ProductForm, LoginForm
│   └── shared/              # Loader, EmptyState
│
├── features/                # Redux slices (feature-based)
│   ├── auth/
│   │   ├── authSlice.js
│   │   └── authAPI.js
│   │
│   ├── products/
│   │   ├── productSlice.js
│   │   └── productAPI.js
│   │
│   └── inventory/
│       ├── inventorySlice.js
│       └── inventoryAPI.js
│
├── lib/                     # External configs
│   ├── supabaseClient.js
│   ├── apiClient.js         # (optional abstraction)
│   └── utils.js
│
├── hooks/                   # Custom hooks
│   ├── useAuth.js
│   ├── useProducts.js
│   └── useDebounce.js
│
├── store/                   # Redux setup
│   ├── store.js
│   └── Provider.js
│
├── services/                # Business logic layer (IMPORTANT ⭐)
│   ├── authService.js
│   ├── productService.js
│   └── inventoryService.js
│
├── constants/
│   ├── routes.js
│   └── config.js
│
├── styles/
│   └── globals.css
│
└── middleware.js            # Route protection
```