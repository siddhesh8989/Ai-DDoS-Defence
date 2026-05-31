# AI DDoS Detection System

A real-time AI-powered DDoS detection and prevention dashboard. The system simulates network traffic, detects anomalies, and displays live alerts through a React frontend backed by an Express API server.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [pnpm](https://pnpm.io/) v8 or higher

Install pnpm if you don't have it:

```bash
npm install -g pnpm
```

## Installation

Clone the repository and install dependencies from the root:

```bash
pnpm install
```

## Running Locally

You need to run two services: the API server and the frontend. Open two terminal windows.

### Terminal 1 — API Server

```bash
cd artifacts/api-server
PORT=3001 pnpm run dev
```

The API server will start on `http://localhost:3001`.

### Terminal 2 — Frontend

```bash
cd artifacts/ddos-detector
PORT=5173 pnpm run dev
```

Open your browser and navigate to `http://localhost:5173`.

## Project Structure

```
.
├── artifacts/
│   ├── api-server/        # Express backend — traffic simulation & alert management
│   └── ddos-detector/     # React + Vite frontend dashboard
└── lib/
    ├── api-spec/          # OpenAPI specification
    ├── api-zod/           # Generated Zod validation schemas
    └── api-client-react/  # Generated React Query hooks for the API
```

## How It Works

- The API server runs a traffic simulator that generates normal and attack traffic patterns.
- Incoming traffic is analyzed in real time using an in-memory store — no database required.
- Detected attacks trigger alerts which are surfaced on the dashboard.
- The frontend polls the API to display live traffic logs, active alerts, and blocked IP addresses.

## Available API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/logs` | Recent traffic logs |
| GET | `/api/alerts` | Active DDoS alerts |
| GET | `/api/blocked-ips` | Currently blocked IP addresses |
| POST | `/api/simulate` | Trigger a DDoS simulation |
