# Natours - Tour Booking Platform

A full-stack tour booking application built with Node.js, Express, MongoDB, and Pug templates.

## Features

- Interactive tour maps with Mapbox
- Secure payments with Stripe
- JWT authentication & authorization
- User account management
- Tour reviews and ratings
- Email notifications
- Security features (rate limiting, data sanitization, etc.)

## Tech Stack

**Backend:**
- Node.js & Express
- MongoDB with Mongoose
- JWT for authentication
- Stripe for payments
- Nodemailer for emails

**Frontend:**
- Pug templates (SSR)
- Mapbox GL for maps
- Parcel for bundling

## Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd natours-booking-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `config.env` file based on `config.env.example`:
   ```bash
   cp config.env.example config.env
   ```
   
   Then fill in your actual values:
   - MongoDB connection string
   - JWT secret
   - Stripe keys
   - Mapbox access token
   - Email service credentials

4. **Start the development server**
   ```bash
   npm start
   ```
   
   This will start both the Express server and Parcel bundler in watch mode.

5. **Visit the application**
   
   Open http://localhost:4010 in your browser

## Docker

Alternatively, run the app in a Docker container:

```bash
npm run docker:build    # Build the image
npm run docker:run      # Start the container
npm run docker:logs     # Watch the logs
npm run docker:stop     # Stop and clean up
```

A production-optimized Dockerfile is also available (`Dockerfile.prod`) with multi-stage builds and minimal image size.

## Available Scripts

- `npm start` - Run both server and client in development mode
- `npm run dev:server` - Run only the Express server
- `npm run dev:js` - Run only Parcel in watch mode
- `npm run build:js` - Build client-side JavaScript for production
- `npm run start:prod` - Run in production mode
- `npm run docker:build` - Build Docker image
- `npm run docker:run` - Run Docker container
- `npm run docker:stop` - Stop Docker container
- `npm run docker:logs` - View Docker container logs

## Project Structure

```
├── controllers/        # Route controllers
├── models/            # Mongoose models
├── routes/            # Express routes
├── views/             # Pug templates
├── public/            # Static assets
│   ├── css/          # Stylesheets
│   ├── img/          # Images
│   └── js/           # Client-side JavaScript
├── utilities/         # Helper functions
└── dev-data/         # Sample data for development
```

## Security Features

- Helmet for security headers
- Rate limiting to prevent brute-force attacks
- Data sanitization against NoSQL injection
- XSS protection
- Parameter pollution prevention

This project was created following Jonas Schmedtmann's Node.js bootcamp course.
