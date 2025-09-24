# Deployment Guide

This guide explains how to deploy the Botanas Chaac e-commerce application to various platforms.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Variables](#environment-variables)
3. [Deployment Options](#deployment-options)
   - [Replit](#replit)
   - [Vercel](#vercel)
   - [Netlify](#netlify)
   - [Docker](#docker)
   - [Traditional Server](#traditional-server)
4. [Post-Deployment Configuration](#post-deployment-configuration)

## Prerequisites

Before deploying, ensure you have:

1. Node.js (v16 or higher) installed
2. npm or yarn package manager
3. Git installed
4. Access to a PostgreSQL database (or NeonDB account)
5. Accounts for payment processors (Stripe, MercadoPago)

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

## Deployment Options

### Replit

The application is already configured to run on Replit. Simply import the repository to Replit and it should work out of the box.

### Vercel

1. Install the Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Run the deployment script:
   ```bash
   ./scripts/deploy-vercel.sh
   ```

   Or deploy manually:
   ```bash
   npm run build
   vercel --prod
   ```

### Netlify

1. Install the Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Run the deployment script:
   ```bash
   ./scripts/deploy-netlify.sh
   ```

   Or deploy manually:
   ```bash
   npm run build
   netlify deploy --prod
   ```

### Docker

1. Run the Docker deployment script:
   ```bash
   ./scripts/deploy-docker.sh
   ```

   Or deploy manually:
   ```bash
   docker build -t chaac-snacks .
   docker run -d -p 5000:5000 --name chaac-snacks-app chaac-snacks
   ```

2. For production deployments with docker-compose:
   ```bash
   docker-compose up -d
   ```

### Traditional Server

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd chaac-snacks
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables (see above)

4. Build the application:
   ```bash
   npm run build
   ```

5. Start the production server:
   ```bash
   npm run start
   ```

## Post-Deployment Configuration

After deploying the application, you should:

1. Configure your domain name (if applicable)
2. Set up SSL certificates (if not provided by your deployment platform)
3. Configure environment variables in your deployment platform
4. Test all payment integrations
5. Verify that the admin panel is accessible and functional
6. Test the product catalog and shopping cart functionality

## Troubleshooting

### Common Issues

1. **Database Connection**: Ensure your DATABASE_URL is correctly configured and accessible from your deployment environment.

2. **Payment Processing**: Verify that your API keys for Stripe and MercadoPago are correctly set in the environment variables.

3. **CORS Issues**: If you encounter CORS errors, check the server configuration in `server/index.ts`.

4. **Image Loading**: If product images don't load, verify that the image paths in `server/storage.ts` are correct for your deployment environment.

### Getting Help

If you encounter issues during deployment:

1. Check the console logs for error messages
2. Verify all environment variables are correctly set
3. Ensure all dependencies are installed correctly
4. Check that the database is accessible and properly configured
5. Contact support for your deployment platform if the issue persists