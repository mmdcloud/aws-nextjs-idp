# 🚀 IDP Platform - Next.js Dashboard

Production-ready Internal Developer Platform (IDP) dashboard built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🔐 **Authentication & Authorization**: NextAuth.js v5 with OIDC/Keycloak integration and role-based access control
- 📊 **Dashboard**: Real-time metrics for deployments, error rates, and cost overview
- 🚀 **Applications**: Create and manage applications with deployment status tracking
- 🎯 **Deployments**: Monitor deployment history with filtering and status badges
- 🏗️ **Infrastructure**: Request and approve infrastructure resources with workflow tracking
- 📝 **Logs**: Real-time log viewer with filtering and search capabilities
- 💰 **Costs**: Cost breakdown, trends, and optimization recommendations
- ⚙️ **Settings**: User preferences, notifications, and API key management
- 🌓 **Dark Mode**: Full dark mode support
- 📱 **Responsive**: Mobile-friendly responsive design

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js v5
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **State Management**: React Hooks + Zustand (optional)

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- Keycloak instance (for OIDC authentication) or configure another OIDC provider

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd aws-nextjs-idp
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and configure:
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
- `OIDC_ISSUER`: Your Keycloak realm URL
- `OIDC_CLIENT_ID`: Your OIDC client ID
- `OIDC_CLIENT_SECRET`: Your OIDC client secret
- `NEXT_PUBLIC_API_URL`: Your backend API URL

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

> **Note**: For development/demo, you can use the "Credentials" provider with **any email and password** to sign in. The "Sign in with Keycloak" option requires a running Keycloak instance.

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Dashboard page
│   ├── applications/      # Applications management
│   ├── deployments/       # Deployments tracking
│   ├── infrastructure/    # Infrastructure requests
│   ├── logs/             # Log viewer
│   ├── costs/            # Cost management
│   └── settings/         # User settings
├── components/
│   ├── layout/           # Layout components (Navbar, Sidebar)
│   ├── ui/               # Reusable UI components
│   └── providers/        # Context providers
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── services/             # API client and services
├── types/                # TypeScript type definitions
├── middleware.ts         # Auth middleware
└── auth.ts              # NextAuth configuration
```

## Role-Based Access Control

The platform supports three user roles:

- **Developer**: Access to applications, deployments, and logs
- **Platform Admin**: Full access including settings and approvals
- **Security**: Access to security-related features and infrastructure approvals

Roles are mapped from Keycloak realm roles.

## API Integration

The dashboard expects a backend API with the following endpoints:

- `GET /api/applications` - List applications
- `POST /api/applications` - Create application
- `GET /api/deployments` - List deployments
- `GET /api/infrastructure` - List infrastructure requests
- `GET /api/logs` - Get logs with filtering
- `GET /api/metrics/dashboard` - Get dashboard metrics
- `GET /api/costs` - Get cost breakdown

Update the API URLs in `services/api.ts` to match your backend.

## CI/CD

GitHub Actions workflow is included in `.github/workflows/ci-cd.yml`:

- Lint and type checking
- Build verification
- Deploy to staging (develop branch)
- Deploy to production (main branch)

Configure deployment secrets in GitHub repository settings.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

MIT

## Support

For issues and questions, please open a GitHub issue.
