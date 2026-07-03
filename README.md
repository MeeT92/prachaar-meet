# Prachar-Meet

A Next.js web application for managing clients, authentication, and meetings for the Prachar platform.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Redux Toolkit + Redux Persist
- **Data Fetching**: TanStack React Query
- **Forms**: React Hook Form + Yup
- **HTTP Client**: Axios
- **Tables**: TanStack React Table
- **Notifications**: React Hot Toast

## Features

- 🔐 Auth Guard (token-based route protection)
- 🔑 Login with Password or OTP
- 👥 Clients CRUD (Create, Read, Update, Delete)
- 📊 Dashboard
- 🗃️ Redux Persist (token stays on refresh)

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd prachar-meet
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and set your API URL.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Build for production

```bash
npm run build
npm run start
```

## Demo Credentials

| Field    | Value              |
|----------|--------------------|
| Email    | admin@prachar.com  |
| Mobile   | 9876543210         |
| Password | 123456             |
| OTP      | 123456             |

## Project Structure

```
app/
├── (authLayout)/     # Login, OTP pages (public)
├── (withLayout)/     # Dashboard, Clients (protected)
├── components/       # Reusable UI components
├── constants/        # Column definitions
├── hooks/            # React Query mutation/query hooks
├── image/            # SVG assets
├── services/         # Axios API layer
├── store/            # Redux store + slices
└── types/            # TypeScript types
```

## Environment Variables

| Variable               | Description         |
|------------------------|---------------------|
| `NEXT_PUBLIC_API_URL`  | Base API URL        |
