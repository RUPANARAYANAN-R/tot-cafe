# ToT Cafe - QR Code Ordering System

A modern, QR-code based cafe ordering system built with Next.js. It allows customers to scan a QR code at their table, view the menu, and place orders directly from their smartphones.

## Features

- **QR Code Table Ordering**: Customers scan a table-specific QR code to access the digital menu.
- **Digital Menu**: Interactive menu interface for browsing and selecting items.
- **Admin Dashboard**: Real-time management interface for cafe staff to track and fulfill orders.
- **State Management**: Built with Zustand for robust global state handling.
- **Animations**: Fluid user experiences powered by Framer Motion.
- **Real-time Data**: Supabase integration for instant order updates.
- **Analytics & Charts**: Integrated with Recharts for visualizing sales and order metrics in the admin dashboard.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Database/Auth**: [Supabase](https://supabase.com/)
- **Charts**: [Recharts](https://recharts.org/)

## Getting Started

### Prerequisites

- Node.js 20+ installed
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   git clone <repository-url>
   cd tot-cafe
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.
   *Note: The home page automatically redirects to table 1 (`/order?t=1`) for demo purposes. In a production environment, customers would access specific table URLs by scanning QR codes.*

## Project Structure

- `src/app/order`: Customer-facing ordering interface.
- `src/app/admin`: Staff-facing dashboard for managing orders.
- `src/app/api`: API routes.
- `src/components`: Reusable UI components.
- `src/stores`: Zustand state stores.
- `src/hooks`: Custom React hooks.
- `src/lib`: Utility functions and Supabase client configuration.
- `src/data`: Mock data or static configuration.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new) from the creators of Next.js. Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## License

This project is licensed under the MIT License.
