# Botanas Chaac E-commerce Store

A full-stack e-commerce application for selling dehydrated chicken snacks for pets, built with React, Node.js, and TypeScript.

## Features

- Product catalog with dehydrated chicken snacks (Patitas de Pollo, Molleja de Pollo, Hígado de Pollo)
- Product detail pages with nutritional information
- Shopping cart functionality
- Admin panel for managing products and API keys
- Payment processing with Stripe and MercadoPago
- Responsive design for all device sizes

## Tech Stack

- **Frontend**: React, TypeScript, TailwindCSS, Vite
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL (NeonDB)
- **Payment Processing**: Stripe, MercadoPago
- **Deployment**: Replit (can be deployed elsewhere with provided scripts)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- PostgreSQL database (or NeonDB account)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd chaac-snacks
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in your configuration:
   ```bash
   cp .env.example .env
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

6. Start production server:
   ```bash
   npm run start
   ```

## Deployment Scripts

The project includes deployment scripts for various platforms:

- `scripts/deploy-replit.sh` - Deploy to Replit
- `scripts/deploy-vercel.sh` - Deploy to Vercel
- `scripts/deploy-netlify.sh` - Deploy to Netlify
- `scripts/deploy-docker.sh` - Deploy with Docker

Additionally, GitHub Actions workflows are included for automated testing and deployment:

- `.github/workflows/test-and-build.yml` - Test and build the application
- `.github/workflows/deploy.yml` - Deploy to GitHub Pages

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md).

## Project Structure

```
chaac-snacks/
├── client/          # Frontend React application
├── server/          # Backend Express server
├── scripts/         # Deployment and utility scripts
├── shared/          # Shared types and utilities
├── .env             # Environment variables
├── .gitignore       # Git ignore file
└── package.json     # Project dependencies and scripts
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database configuration
DATABASE_URL=your_database_url_here

# Session configuration
SESSION_SECRET=your_session_secret_here

# Server configuration
PORT=5000

# Stripe configuration
STRIPE_PUBLIC_KEY=your_stripe_public_key_here
STRIPE_SECRET_KEY=your_stripe_secret_key_here

# Mercadopago configuration
MERCADOPAGO_PUBLIC_KEY=your_mercadopago_public_key_here
MERCADOPAGO_ACCESS_TOKEN=your_mercadopago_access_token_here
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - Type check with TypeScript

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.