# Banana Brain — Code References & File Mapping Document

**Module:** Distributed Systems & Software Final Engineering (SFE) — University of Bedfordshire  
**Student:** Sujal Kunwar (`sujal.kunwar@patancollege.edu.np`)  
**Project Repository:** [github.com/sujalkunwar-pcps/SFE](https://github.com/sujalkunwar-pcps/SFE)  
**Document Purpose:** Exhaustive line-by-line source code index supporting oral defense, code inspection, and viva assessment.

---

## 1. Criterion 1: Version Control & Code Organization

### 1.1 Four-Tier Layered Architecture
| Architecture Tier | Directory Path | Key Implementation Files | Architectural Responsibility |
|---|---|---|---|
| **Presentation (Client)** | `public/` | `game.html`, `js/game.js`, `js/ui.js`, `css/tokens.css` | User interaction, number pad events, responsive view rendering |
| **Routing & Middleware** | `src/routes/`, `src/middleware/` | `game.routes.js`, `auth.middleware.js`, `csrf.middleware.js` | Endpoint mapping, session guards, rate-limiting, body validation |
| **Controllers** | `src/controllers/` | `game.controller.js`, `auth.controller.js` | Request parameter extraction, status codes, response formatting |
| **Domain Services** | `src/services/` | `game.service.js`, `banana-api.service.js`, `auth.service.js` | Authoritative scoring, API communication, password cryptography |
| **Data Repositories** | `src/repositories/` | `challenge.repository.js`, `user.repository.js`, `game.repository.js` | Isolated SQL statements, parameter binding, schema transformations |
| **Database Abstraction** | `src/config/` | `database.js`, `env.js` | Dual-engine persistence (MySQL & SQLite), connection pooling |

### 1.2 Separation of Concerns Proof
* **Service Independence:** [`src/services/game.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/game.service.js#L5-L11)
  * Lines 5–11 import only repository abstractions and event emitters. The service has **zero knowledge** of whether MySQL, PostgreSQL, or SQLite is running underneath.
* **Controller Sanitization:** [`src/controllers/game.controller.js`](file:///c:/Users/sujal/Desktop/SFE/src/controllers/game.controller.js#L8-L20)
  * Lines 8–20 cleanly delegate to `gameService.startChallenge` without embedding business scoring rules or SQL syntax into HTTP handlers.

### 1.3 Git Version Control Strategy
* **Branch Strategy:** 12 feature branches developed and merged into `main`:
  * `feature/design-tokens-ui`, `feature/banana-api-adapter`, `feature/virtual-identity-auth`, `feature/relational-database`, `feature/game-loop-scoring`, `feature/event-driven-architecture`, `feature/leaderboard-profiles`, `feature/express-server`, `feature/automated-testing`, `feature/mysql-xampp-support`, `feature/serverless-cloud-deploy`, `docs/coursework-deliverables`.
* **Semantic Release Tags:**
  * `v0.1.0-scaffold`: Initial project scaffolding and dependency baseline.
  * `v0.5.0-alpha`: Core UI, Banana API adapter, and authentication services.
  * `v1.0.0-release`: Full game loop, event bus, and 24 passing automated tests.
  * `v1.1.0-complete`: Dual-driver MySQL XAMPP support and serverless deployment configuration.
  * `v1.2.0-firstclass`: Coursework defense deliverables and First-Class rubric evaluation.

---

## 2. Criterion 2: Event-Driven Architectures

### 2.1 Server-Side Domain Event Bus (Node.js Core EventEmitter)
* **Custom Emitter Declaration:** [`src/events/event-emitter.js`](file:///c:/Users/sujal/Desktop/SFE/src/events/event-emitter.js#L5-L25)
  * Lines 5–13 declare `DomainEventEmitter` extending Node.js native `EventEmitter` with `maxListeners = 20`.
  * Lines 18–25 export standard domain event constants:
    * `DOMAIN_EVENTS.CHALLENGE_STARTED = 'challenge.started'`
    * `DOMAIN_EVENTS.ANSWER_SUBMITTED = 'answer.submitted'`
    * `DOMAIN_EVENTS.CHALLENGE_COMPLETED = 'challenge.completed'`
    * `DOMAIN_EVENTS.SCORE_UPDATED = 'score.updated'`
    * `DOMAIN_EVENTS.SESSION_COMPLETED = 'game.session.completed'`
    * `DOMAIN_EVENTS.USER_REGISTERED = 'user.registered'`
* **Domain Event Dispatching:** [`src/services/game.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/game.service.js#L38-L42) & [L170–L190](file:///c:/Users/sujal/Desktop/SFE/src/services/game.service.js#L170-L190)
  * Line 38: Emits `CHALLENGE_STARTED` when a puzzle challenge is initiated.
  * Line 170: Emits `ANSWER_SUBMITTED` with response time telemetry.
  * Line 177: Emits `CHALLENGE_COMPLETED` with points awarded and updated streak.
  * Line 185: Emits `SCORE_UPDATED` with delta points for asynchronous leaderboard and audit processing.
* **Decoupled Observers / Listeners:** [`src/events/event-handlers.js`](file:///c:/Users/sujal/Desktop/SFE/src/events/event-handlers.js#L8-L65)
  * Lines 10–16: Listener for `CHALLENGE_STARTED`.
  * Lines 19–26: Listener for `ANSWER_SUBMITTED`.
  * Lines 29–37: Listener for `CHALLENGE_COMPLETED`.
  * Lines 40–46: Listener for `SCORE_UPDATED`.
  * Lines 58–63: Listener for `USER_REGISTERED`.

### 2.2 Client-Side Event Architecture
* **Custom Browser Event Bus:** [`public/js/event-bus.js`](file:///c:/Users/sujal/Desktop/SFE/public/js/event-bus.js#L6-L47)
  * Lines 6–36 define `ClientEventBus` with `on()`, `off()`, and `emit()` methods implementing the Publish-Subscribe pattern.
* **Interactive DOM Event Listeners:** [`public/js/game.js`](file:///c:/Users/sujal/Desktop/SFE/public/js/game.js#L48-L93)
  * Lines 50–57: `click` listeners on `#submitBtn` and `#nextBtn`.
  * Lines 59–67: Dynamic `click` listeners attached to keypad numbers `0` through `9`.
  * Lines 70–92: Physical keyboard `keydown` listeners supporting numeric entry, `Enter` submission, and `Space` challenge skips.
* **Temporal Interval Event (Timer Countdown):** [`public/js/game.js`](file:///c:/Users/sujal/Desktop/SFE/public/js/game.js#L158-L172)
  * Lines 163–171: 1,000ms recurring `setInterval` tick down.
  * Lines 193–201: Automatically fires `handleTimeExpired()` when remaining time reaches 0.

---

## 3. Criterion 3: Interoperability

### 3.1 External Web Service Interoperability (Banana API)
* **Banana API Client Adapter:** [`src/services/banana-api.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/banana-api.service.js#L27-L83)
  * Lines 27–45: Calls `https://marcconrad.com/uob/banana/api.php?out=json` over HTTPS/TLS.
  * Lines 31–32: Implements an 8-second timeout enforcement using native `AbortController`.
  * Line 42: Sets `redirect: 'follow'` to handle HTTP 301/302 redirects automatically.
  * Lines 89–104: Validates the external API schema contract (`question` must be a valid HTTP URL, `solution` must be integer 0–9).
* **Circuit Breaker & Offline Resilience Fallback:** [`src/services/banana-api.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/banana-api.service.js#L11-L15) & [L70–L80](file:///c:/Users/sujal/Desktop/SFE/src/services/banana-api.service.js#L70-L80)
  * Lines 11–15: Bundled sample puzzle fixtures (`FALLBACK_PUZZLES`).
  * Lines 70–80: In case of university network partitions or endpoint outage, gracefully degrades to bundled sample puzzles, ensuring 100% viva availability.

### 3.2 Solution Withholding Invariant (Anti-Cheat Security)
* **Server-Side Secrecy Extraction:** [`src/repositories/challenge.repository.js`](file:///c:/Users/sujal/Desktop/SFE/src/repositories/challenge.repository.js#L43-L51)
  * Lines 43–51 implement `toPublic(challenge)`: Strips the `solution` property entirely before serializing JSON to the client. The browser receives **only** `{ id, imageUrl, expiresAt, createdAt }`.
* **Verification in Integration Tests:** [`tests/integration/game-flow.test.js`](file:///c:/Users/sujal/Desktop/SFE/tests/integration/game-flow.test.js#L58-L60)
  * Lines 58–60 explicitly assert `assert.equal(res.body.challenge.solution, undefined)`.

### 3.3 Relational Database Protocol Interoperability
* **Dual-Driver Engine:** [`src/config/database.js`](file:///c:/Users/sujal/Desktop/SFE/src/config/database.js#L13-L69)
  * Lines 24–48: Connects to MySQL/MariaDB on TCP port 3306 using binary socket connection pooling (`mysql2/promise`).
  * Lines 44–47: Automatic graceful failover to SQLite (`node:sqlite` `DatabaseSync`) if MySQL daemon is stopped.
  * Lines 71–120: Exposes a standardized Promise interface (`query()`, `get()`, `run()`, `exec()`) identical for both drivers.

---

## 4. Criterion 4: Virtual Identity & Security

### 4.1 Persona Modeling & Database Schema
* **Virtual Identity Table DDL:** [`src/database/schema.sql`](file:///c:/Users/sujal/Desktop/SFE/src/database/schema.sql#L9-L22)
  * Columns: `id`, `username`, `email`, `password_hash`, `display_name`, `bio`, `avatar_color`, `role`, `created_at`.
* **Aggregate Player Stats Table DDL:** [`src/database/schema.sql`](file:///c:/Users/sujal/Desktop/SFE/src/database/schema.sql#L25-L35)
  * Columns: `user_id` (FK cascade), `total_score`, `games_played`, `correct_answers`, `incorrect_answers`, `current_streak`, `best_streak`, `last_played_at`.

### 4.2 Cryptographic Password Hashing (Bcrypt)
* **Salt Generation & Hashing:** [`src/services/auth.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/auth.service.js#L63-L65)
  * Lines 63–64: Uses `bcrypt.genSalt(10)` and `bcrypt.hash(password, salt)` to create a 60-character adaptive work factor hash string. Passwords are never stored in plain text.
* **Constant-Time Verification:** [`src/services/auth.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/auth.service.js#L104-L110)
  * Line 104: `bcrypt.compare(password, user.password_hash)` performs constant-time comparison, neutralizing timing attack exploits.

### 4.3 Stateful Session Security
* **Session Middleware Configuration:** [`src/app.js`](file:///c:/Users/sujal/Desktop/SFE/src/app.js#L48-L61)
  * Line 50: Signed cookie name `banana_brain_sid`.
  * Line 55: `httpOnly: true` (strictly prevents client JavaScript access via `document.cookie`, neutralizing XSS token theft).
  * Line 56: `secure: env.COOKIE_SECURE` (enforced true in HTTPS production).
  * Line 57: `sameSite: 'lax'` (defends against Cross-Site Request Forgery).
* **Session Fixation Prevention:** [`src/controllers/auth.controller.js`](file:///c:/Users/sujal/Desktop/SFE/src/controllers/auth.controller.js#L13) & [L36](file:///c:/Users/sujal/Desktop/SFE/src/controllers/auth.controller.js#L36)
  * Lines 13 and 36 call `req.session.regenerate()` immediately upon successful registration and login.
* **Authentication Guard Middleware:** [`src/middleware/auth.middleware.js`](file:///c:/Users/sujal/Desktop/SFE/src/middleware/auth.middleware.js#L6-L23)
  * Lines 7–15 verify active session `req.session.userId`, rejecting unauthenticated requests with HTTP 401 Unauthorized.

### 4.4 Authorization & Access Control (Anti-IDOR)
* **Challenge Ownership Guard:** [`src/services/game.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/game.service.js#L76-L80)
  * Line 76: `if (challenge.user_id !== userId) throw new Error('Forbidden')` (HTTP 403 Forbidden). Ensures a malicious player cannot hijack or answer another user's challenge.
* **Duplicate Answer Prevention:** [`src/services/game.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/game.service.js#L83-L87)
  * Line 83: `if (challenge.is_completed === 1) throw new Error('Conflict')` (HTTP 409 Conflict) prevents replay/spamming attacks on already answered puzzles.

### 4.5 Application Hardening Middleware
* **Anti-CSRF Synchronizer Token:** [`src/middleware/csrf.middleware.js`](file:///c:/Users/sujal/Desktop/SFE/src/middleware/csrf.middleware.js#L8-L44)
  * Lines 10–12 generate cryptographically secure 24-byte hex tokens (`crypto.randomBytes(24)`).
  * Lines 25–41 validate `x-csrf-token` header on all state-changing HTTP verbs (`POST`, `PUT`, `DELETE`).
* **Sliding-Window IP Rate Limiter:** [`src/middleware/rate-limit.middleware.js`](file:///c:/Users/sujal/Desktop/SFE/src/middleware/rate-limit.middleware.js#L23-L60)
  * Lines 46–56 enforce sliding-window IP throttling, returning HTTP 429 Too Many Requests with standard `Retry-After` headers.
* **Security Headers:** [`src/app.js`](file:///c:/Users/sujal/Desktop/SFE/src/app.js#L35-L41)
  * `X-Content-Type-Options: nosniff`
  * `X-Frame-Options: SAMEORIGIN`
  * `X-XSS-Protection: 1; mode=block`
  * `Referrer-Policy: strict-origin-when-cross-origin`

---

## 5. Automated Test Suite Index

| Test Suite | Test File Path | Subtests | Key Validations |
|---|---|:---:|---|
| **Scoring Engine** | `tests/unit/scoring.test.js` | 6 | Base 100pts, speed bonuses (<10s, <20s, <30s), streak multiplier (cap +100), streak reset on incorrect answer |
| **Validation Rules** | `tests/unit/validation.test.js` | 5 | Banana API schema contract, URL protocol validation, numeric range (0–9), malformed payload rejection |
| **Virtual Identity** | `tests/integration/auth.test.js` | 5 | Registration (201), duplicate username rejection (409), invalid password rejection (401), login session cookie issuance (200), profile retrieval (200) |
| **Game Loop** | `tests/integration/game-flow.test.js` | 5 | Solution withholding secrecy verification, Anti-IDOR guard (403), correct answer scoring, duplicate submission rejection (409), leaderboard score reflection |
| **API Adapter** | `tests/integration/banana-api.test.js` | 3 | Live HTTPS endpoint communication, secret solution server-side containment, graceful circuit-breaker degradation to sample fixtures |
