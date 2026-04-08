# TOEIC Web Platform

This repository contains the source code for the TOEIC Web Platform. The project is organized into a modular structure, currently featuring an isolated frontend environment, with the backend environment to be integrated in future phases.

## Project Structure

- `/frontend`: Contains the client-side React application built with TypeScript, Vite, and Tailwind CSS.
- `/backend`: (Reserved for future development) Will contain the server-side API and database configuration.

## Prerequisites

Before you begin, ensure your local development environment meets the following requirements:
- Node.js (version 18.x or higher recommended)
- npm (included with Node.js) or another package manager like yarn or pnpm
- Git

## Getting Started

Follow these step-by-step instructions to clone the repository and run the application locally.

### 1. Clone the Repository

Clone the project to your local machine and navigate into the root directory:

```bash
git clone <your-repository-url>
cd TOEIC-Web
```

### 2. Frontend Environment Setup

Navigate to the frontend directory, install the required dependencies, and initialize the development server:

```bash
cd frontend
npm install
npm run dev
```

Once the development server is running, the application will be accessible by default at `http://localhost:5173`. Open this URL in your web browser to view the development build.

## Frontend Scripts

Within the `frontend` directory, the following NPM scripts are available for project management:

- `npm run dev`: Starts the local development server with hot-module replacement (HMR).
- `npm run build`: Compiles and bundles the application into the `dist` folder for production deployment.
- `npm run lint`: Executes ESLint to verify code quality, syntax consistency, and correct formatting.
- `npm run preview`: Serves the built production application locally to verify the build output.

## Technology Stack

### Frontend
- UI Library: React
- Language: TypeScript
- Build Tool / Bundler: Vite
- Styling: Tailwind CSS
- Routing: React Router DOM
