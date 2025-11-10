# MyStack – Full-Stack Web Boilerplate

MyStack is a batteries-included starter template for building modern full-stack web applications.  
It ships with a **React + Vite** client and an **Express + Node.js** REST API that share a single monorepo and a unified development workflow.

---

## How the App Works

1. **Monorepo Structure**
   - `/client` – React SPA built with Vite
   - `/server` – Express REST API
   - Shared ESLint, Prettier, and TypeScript configs at the root

2. **Development Workflow**
   - `npm run dev` spins up both client (port 5173) and server (port 3000) concurrently with hot-reload
   - The client proxies `/api/*` requests to the server automatically (see `vite.config.ts`)

3. **Production Build**
   - `npm run build` compiles the client to `/client/dist` and the server to `/server/dist`
   - `npm start` runs the compiled server which statically serves the built React app, giving you a single deployable unit

---

## Installed Tools

### Client (`/client`)

| Tool / Package    | Purpose                            |
| ----------------- | ---------------------------------- |
| Vite 5            | Ultra-fast dev server & build tool |
| React 18          | UI library                         |
| React Router 6    | Client-side routing                |
| Axios             | HTTP client for API calls          |
| Tailwind CSS 3    | Utility-first styling              |
| ESLint + Prettier | Linting & formatting               |
| TypeScript 5      | Type-safe React code               |

### Server (`/server`)

| Tool / Package    | Purpose                         |
| ----------------- | ------------------------------- |
| Node.js 20 LTS    | Runtime                         |
| Express 4         | REST API framework              |
| cors              | Cross-origin resource sharing   |
| dotenv            | Environment variable management |
| nodemon           | Dev-time auto-reload            |
| ESLint + Prettier | Linting & formatting            |
| TypeScript 5      | Type-safe backend code          |

---

## Quick Start (How to Use)

1. **Clone the repo**

   ```bash
   git clone <your-repo>
   cd mystack
   ```

2. **Install dependencies** (root installs both client & server)

   ```bash
   npm install
   ```

3. **Create a local environment file**  
   Copy the sample env file and adjust any secrets/ports:

   ```bash
   cp server/.env.example server/.env
   ```

4. **Fire up the full stack**

   ```bash
   npm run dev
   ```

   - Client: http://localhost:5173
   - Server: http://localhost:3000
   - API proxy: every `/api/*` call from the client is automatically forwarded to the server

5. **Develop your features**
   - Add pages in `client/src/pages`
   - Add API routes in `server/src/routes`
   - Shared types can live in `shared/types` (auto-imported by both sides)

6. **Build for production**

   ```bash
   npm run build
   ```

7. **Run the production build locally**
   ```bash
   npm start
   ```
   The server now serves the static React build on the port defined in `server/.env` (default 3000).

---

## Scripts

| Command         | Description                                 |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Start client + server in watch mode         |
| `npm run build` | Build both client and server for production |
| `npm start`     | Serve production build from server          |
| `npm run lint`  | Lint entire codebase (client & server)      |
| `npm run fmt`   | Auto-format code with Prettier              |

---

## License

MIT – feel free to rip apart and reuse however you like.
