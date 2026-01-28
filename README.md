# Jivo Care - Healthcare Platform

A modern healthcare platform built with Next.js 14, Material-UI, and TypeScript. Book lab tests, health checkups, and doctor consultations online.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **UI Library:** Material-UI (MUI) v6
- **Styling:** Emotion (CSS-in-JS)
- **Font:** Poppins (Google Fonts)

## 📁 Project Structure

```
jivocare-assignment/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Homepage
│   ├── offerings/          # Offerings page
│   ├── health-insurance/   # Insurance page
│   └── wellness-calculators/ # Calculators page
│
├── components/
│   ├── common/             # Reusable UI components
│   │   ├── Skeleton.tsx    # Loading placeholders
│   │   ├── ErrorBoundary.tsx # Error handling
│   │   └── EmptyState.tsx  # No data states
│   ├── home/               # Homepage sections
│   ├── layout/             # Header, Footer, Navigation
│   └── ui/                 # UI primitives
│
├── constants/              # App-wide constants
│   ├── colors.ts           # Color palette
│   ├── routes.ts           # Route definitions
│   └── config.ts           # App configuration
│
├── data/                   # Static data (ready for API)
│   ├── navigation.ts       # Nav items, footer links
│   ├── services.ts         # Service tabs data
│   ├── diagnostics.ts      # Test categories
│   └── healthProfiles.ts   # Age-based profiles
│
├── hooks/                  # Custom React hooks
│   ├── useDebounce.ts      # Search debouncing
│   ├── useLocalStorage.ts  # Persistent state
│   ├── useScrollPosition.ts # Scroll detection
│   ├── useMediaQuery.ts    # Responsive breakpoints
│   └── useToggle.ts        # Boolean state
│
├── services/               # API layer
│   ├── api.ts              # HTTP client
│   └── healthService.ts    # Health-related APIs
│
├── types/                  # TypeScript definitions
│   ├── health.ts           # Health entities
│   ├── navigation.ts       # Nav types
│   └── common.ts           # Generic types
│
├── utils/                  # Utility functions
│   ├── formatters.ts       # Price, date formatting
│   ├── validators.ts       # Input validation
│   ├── helpers.ts          # Generic helpers
│   └── cn.ts               # Class name utilities
│
├── theme/                  # MUI theme configuration
│   └── theme.ts            # Custom theme
│
└── public/                 # Static assets
```

## 🏗️ Architecture Decisions

### Type Safety
- Centralized TypeScript definitions in `/types`
- Strict mode enabled for compile-time error catching

### Data Management
- Static data extracted to `/data` folder
- Ready for API integration with service layer
- Clear separation of concerns

### Custom Hooks
- Reusable logic extracted to hooks
- SSR-safe implementations
- Memoization for performance

### Component Structure
- Common components in `/components/common`
- Feature-specific components in `/components/home`
- Layout components in `/components/layout`

### Styling
- MUI theming for consistent design
- Centralized color constants
- Responsive breakpoints

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project
cd jivocare-assignment

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## 📦 Key Features

- **Lab Test Booking** - Browse and book diagnostic tests
- **Health Packages** - Curated health checkup packages
- **Doctor Consultation** - Connect with specialists
- **Medicine Delivery** - Order medicines online
- **Health Insurance** - Compare and buy plans

## 🎨 Design System

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#074848` | Main brand color |
| Secondary | `#1E8281` | Accents, highlights |
| Accent | `#A4CCA0` | Success, CTAs |

### Typography
- **Font Family:** Poppins
- **Weights:** 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)

## 🔧 Configuration

Environment variables (create `.env.local`):

```env
NEXT_PUBLIC_API_URL=https://api.jivocare.com
```

## 📄 License

This project is proprietary and confidential.

---

Built with ❤️ for Jivo Care
