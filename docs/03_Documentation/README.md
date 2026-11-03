# Banana Brain — Distributed Puzzle Challenge Platform
## Comprehensive Technical Documentation & Module Submission Report

**Institution:** University of Bedfordshire  
**Faculty:** Creative Arts, Technologies & Science (CATS)  
**Module:** Distributed Systems & Software Final Engineering (SFE)  
**Student Name:** Sujal Kunwar  
**Student ID / Academic Email:** `sujal.kunwar@patancollege.edu.np`  
**Coursework Submission Directory:** `03_Documentation`  
**GitHub Repository:** [github.com/sujalkunwar-pcps/SFE](https://github.com/sujalkunwar-pcps/SFE)  

---

## 1. Executive Abstract

**Banana Brain** is an enterprise-grade distributed educational web gaming platform engineered to solve mathematical puzzle challenges in a secure, competitive, and highly available multi-tier environment. The application interoperates with Dr. Marc Conrad’s official Banana API web service (`https://marcconrad.com/uob/banana/api.php?out=json`), orchestrating puzzle retrieval, authoritative scoring, real-time leaderboard positioning, and persistent player personas.

The system is designed with an emphasis on **modularity**, **fault isolation**, **data integrity**, and **defense-in-depth security**. It showcases a decoupled 4-tier layered architecture, an asynchronous publish-subscribe event-driven bus, an authoritative backend proxy adapter ensuring solution confidentiality, dual-driver database persistence (MySQL over TCP port 3306 and zero-configuration SQLite), and strict virtual identity session management.

---

## 2. System Architecture & Key Design Decisions

The software engineering methodology strictly separates presentation, application routing, core business logic, and persistence into distinct layers:

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                      1. CLIENT PRESENTATION TIER                        │
│   • Semantic HTML5 Views: /game.html, /leaderboard.html, /profile.html  │
│   • Responsive Dark-Mode CSS Design Tokens (public/css/tokens.css)      │
│   • Decoupled Client Event Bus (public/js/event-bus.js)                 │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ JSON over HTTP/1.1 (REST)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                     2. APPLICATION & ROUTING TIER                       │
│   • Express.js Application Factory (src/app.js)                         │
│   • Security Headers: Helmet-grade (CSP, X-Content-Type, X-Frame)      │
│   • Stateful Session Middleware: HttpOnly signed cookies (SameSite=Lax) │
│   • Rate Limiting & Anti-CSRF Synchronizer Token Guards                 │
│   • RESTful Controllers: src/controllers/ (auth, game, leaderboard)     │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                       3. DOMAIN SERVICE LAYER                           │
│   • Core Business Logic: src/services/ (game.service, auth.service)     │
│   • Domain Event Emitter: Node.js EventEmitter (src/events/)            │
│   • Solution Secrecy Guard: Strips solutions before browser delivery   │
│   • Authoritative Scoring: Base 100pts + Speed Bonus + Streak Multiplier│
└───────────────────┬─────────────────────────────────┬───────────────────┘
                    │                                 │
     Outbound HTTPS │                                 │ Database Protocol
                    ▼                                 ▼
┌──────────────────────────────────────┐  ┌───────────────────────────────┐
│  EXTERNAL MICROSERVICE ADAPTER       │  │    DATA ACCESS & PERSISTENCE  │
│  • Dr. Marc Conrad's Banana API      │  │  • Repositories (src/repos/)  │
│  • AbortController (8s Timeout)      │  │  • Dual Driver (database.js)  │
│  • HTTP 301/302 Redirect Handler     │  │  • MySQL (XAMPP Port 3306)    │
│  • Offline Circuit-Breaker Fallback  │  │  • SQLite (Local Auto-Fallback│
└──────────────────────────────────────┘  └───────────────────────────────┘
```

---

## 3. Technology Stack

* **Server Runtime:** Node.js v20.x / v22.x (ES Modules)
* **Web Application Framework:** Express.js 4.x
* **Primary Relational Database:** MySQL / MariaDB (via XAMPP TCP port 3306 with `mysql2/promise` connection pooling)
* **Embedded Fallback Database:** SQLite3 (`node:sqlite` `DatabaseSync` with Write-Ahead Logging WAL mode)
* **Cryptographic Engine:** `bcryptjs` (Salted Key Derivation with 10 salt rounds)
* **Session Management:** `express-session` with signed `HttpOnly`, `SameSite=Lax` cookie flags
* **Interoperability Client:** Native Fetch API with `AbortController` timeout management
* **Automated Test Harness:** Node.js native test runner (`node:test`, `node:assert/strict`) & Supertest
* **Frontend Technologies:** Vanilla JavaScript (ES6+ Modules), CSS3 Variables / Tokens, Semantic HTML5

---

## 4. Repository Structure

```text
SFE/
├── api/
│   └── index.js                      # Vercel serverless function entrypoint
├── data/
│   └── banana_brain.db               # Local SQLite database storage
├── docs/
│   ├── 03_Documentation/             # Formal Module Submission Documents
│   │   ├── README.md                 # System overview and deployment guide
│   │   ├── Code_References.md        # Comprehensive file and line number map
│   │   ├── System_Architecture.pdf   # Architectural specification document
│   │   ├── Database_Design.pdf       # Relational schema and data dictionary
│   │   └── Testing_Evidence.pdf      # Test execution matrix and verification
│   └── extras/                       # Historical defense guides & reference archives
├── public/                           # Client presentation assets
│   ├── css/                          # Design tokens, components, and layout styles
│   ├── js/                           # Frontend modules (api-client, game, event-bus)
│   ├── game.html                     # Interactive challenge arena view
│   ├── index.html                    # Welcome & landing page
│   ├── leaderboard.html              # Competitive global rankings podium
│   ├── login.html                    # Authentication entrypoint
│   ├── profile.html                  # Virtual identity customization
│   └── register.html                 # New player persona onboarding
├── scripts/
│   └── setup-mysql.js                # Automated MySQL provisioning script
├── src/
│   ├── config/                       # Environment variables and dual DB adapter
│   ├── controllers/                  # HTTP request/response handlers
│   ├── database/                     # DDL schemas (SQLite & MySQL) and migrations
│   ├── events/                       # Domain event emitter and decoupled listeners
│   ├── middleware/                   # Authentication guard, CSRF, rate-limiter, errors
│   ├── repositories/                 # Isolated SQL data access queries
│   ├── services/                     # Business logic and Banana API adapter
│   ├── utils/                        # Structured application logging
│   ├── app.js                        # Express application pipeline factory
│   └── server.js                     # HTTP server bootstrapper
├── tests/
│   ├── integration/                  # Auth, game loop, and API adapter test suites
│   ├── unit/                         # Scoring engine and schema validation tests
│   └── test-runner.js                # Master test orchestrator
├── .env                              # Local runtime secrets
├── .env.example                      # Production-ready configuration template
├── package.json                      # Project dependencies & npm scripts
└── vercel.json                       # Cloud deployment configuration
```

---

## 5. Quick-Start & Installation Guide

### Prerequisites
* **Node.js:** v20.0.0 or higher (`node -v`)
* **npm:** v10.0.0 or higher (`npm -v`)
* *(Optional)* **XAMPP Control Panel:** For MySQL testing on port 3306

### Step 1: Clone and Install Dependencies
```bash
git clone https://github.com/sujalkunwar-pcps/SFE.git
cd SFE
npm install
```

### Step 2: Environment Configuration
Create a local `.env` file by copying the provided `.env.example`:
```bash
cp .env.example .env
```
Default configuration values:
```ini
PORT=3000
NODE_ENV=development
DB_DRIVER=sqlite
DB_SQLITE_PATH=./data/banana_brain.db
DB_MYSQL_HOST=127.0.0.1
DB_MYSQL_PORT=3306
DB_MYSQL_USER=root
DB_MYSQL_PASSWORD=
DB_MYSQL_DATABASE=banana_brain
SESSION_NAME=banana_brain_sid
SESSION_SECRET=banana_brain_super_secret_session_key_2026_xyz!
BANANA_API_BASE_URL=https://marcconrad.com/uob/banana/api.php
BANANA_API_TIMEOUT_MS=8000
ENABLE_OFFLINE_FALLBACK=true
```

### Step 3: Database Selection (Dual-Driver)
* **Option A: SQLite (Default & Zero-Configuration):**
  Leave `DB_DRIVER=sqlite` in `.env`. The database will automatically initialize at `./data/banana_brain.db` on first run.
* **Option B: MySQL (via XAMPP):**
  1. Open XAMPP Control Panel and click **Start** next to MySQL.
  2. Change `.env` setting to: `DB_DRIVER=mysql`.
  3. Execute automated database provisioning:
     ```bash
     npm run setup:mysql
     ```
  *(Note: If MySQL is selected but unavailable, the application gracefully auto-falls back to SQLite without crashing).*

### Step 4: Launching the Application
```bash
npm run dev
```
Open your browser and navigate to: **`http://localhost:3000`**

---

## 6. Verification & Automated Test Execution

The platform is fortified with an end-to-end automated test suite covering all critical algorithmic, cryptographic, and distributed boundaries.

Execute all test suites with:
```bash
npm test
```

### Expected Output Summary:
```text
✔ Scoring & Streak Engine Unit Tests (6 subtests passing)
✔ Validation & Contract Rules Unit Tests (5 subtests passing)
✔ Virtual Identity & Authentication Integration Tests (5 subtests passing)
✔ Game Loop & Solution Confidentiality Integration Tests (5 subtests passing)
✔ Banana API Interoperability & Adapter Tests (3 subtests passing)

# tests 24
# suites 5
# pass 24
# fail 0
# duration_ms ~2000ms
```

---

## 7. RESTful API Specification

| Method | Endpoint | Access Level | Description | Status Codes |
|---|---|:---:|---|:---:|
| `POST` | `/api/auth/register` | Public | Registers a new player identity with bcrypt password hashing | `201`, `400`, `409` |
| `POST` | `/api/auth/login` | Public | Authenticates credentials, regenerates session, sets HttpOnly cookie | `200`, `400`, `401` |
| `POST` | `/api/auth/logout` | Session | Destroys server-side session and clears cookie | `200` |
| `GET` | `/api/auth/me` | Session | Retrieves current authenticated user's profile | `200`, `401` |
| `POST` | `/api/game/challenges` | Session | Fetches puzzle from Banana API, strips solution, returns sanitized payload | `200`, `401`, `502` |
| `POST` | `/api/game/challenges/:id/answer` | Session | Validates answer against server-held solution, awards score, emits events | `200`, `400`, `403`, `409`, `410` |
| `GET` | `/api/game/stats` | Session | Fetches personal aggregate statistics, accuracy %, streaks, and rank | `200`, `401` |
| `GET` | `/api/game/history` | Session | Retrieves paginated historical challenge attempts | `200`, `401` |
| `GET` | `/api/leaderboard` | Public | Returns global ranked player podium | `200` |
| `GET` | `/api/csrf-token` | Session | Issues cryptographically secure CSRF synchronizer token | `200` |
| `GET` | `/api/health` | Public | System status, database driver diagnostics, and uptime timestamp | `200` |

---

## 8. Alignment with Academic Assessment Criteria (1st Class Honours)

1. **Version Control & Modularity (Criterion 1):**
   * 12 distinct feature branches and 5 semantic release tags (`v0.1.0` through `v1.2.0`).
   * Clean separation into Routes, Controllers, Services, and Repositories allowing database changes with zero impact on presentation.
2. **Event-Driven Architecture (Criterion 2):**
   * Decoupled Node.js `EventEmitter` pattern on the server dispatching 5 domain events (`challenge.started`, `answer.submitted`, `challenge.completed`, `score.updated`, `user.registered`).
   * Browser-side `ClientEventBus` for responsive asynchronous UI feedback and timer state handling.
3. **Interoperability (Criterion 3):**
   * Backend Proxy Adapter communicating with Dr. Marc Conrad’s PHP web service via HTTPS.
   * **Solution Withholding Security:** The solution is extracted on the server and never delivered to client network memory.
   * Circuit-breaker fault tolerance with 8-second `AbortController` timeout and offline fixtures.
   * Heterogeneous database interoperability via MySQL binary socket protocol and SQLite.
4. **Virtual Identity & Security (Criterion 4):**
   * Passwords hashed using salted `bcrypt` (10 rounds) against rainbow-table attacks.
   * Signed `HttpOnly`, `SameSite=Lax` session cookies providing immunity to client-side XSS token exfiltration.
   * Anti-IDOR checks (`challenge.user_id === req.session.userId`), session regeneration against fixation, and sliding-window rate limiting.
