# 🎬 Video Presentation Script & Recording Guide (5–6 Minutes)

**Coursework:** Distributed Systems & Software Final Engineering (SFE) — University of Bedfordshire  
**Project:** Banana Brain Distributed Puzzle Platform  
**Student:** Sujal Kunwar (`sujal.kunwar@patancollege.edu.np`)  
**Target Video Duration:** **5 to 6 minutes** (Hard maximum allowed: 10 minutes)  
**Recording Software:** OBS Studio  

---

## 🖥️ OBS Studio Setup: How to Keep the Script Invisible

You want to read your script smoothly without the examiner seeing it on the video. Choose one of these 3 easy setups:

### Option A: The Phone / Tablet Method (Recommended & Simplest)
1. Open this file (`VIDEO_PRESENTATION_SCRIPT.md`) or your GitHub repo on your **mobile phone** or **tablet**.
2. Prop your phone right next to your computer webcam/screen at eye level.
3. In OBS, capture your **entire desktop** (`Display Capture`).
4. Read naturally from your phone while your hands navigate VS Code and the browser.

### Option B: OBS "Window Capture" (Single Monitor Setup)
1. Split your screen: Put **VS Code + Chrome** on the left 75%, and your script on the right 25%.
2. In OBS Studio, do **NOT** use `Display Capture`.
3. Add a **`Window Capture`** source for **Google Chrome**, and a second **`Window Capture`** source for **VS Code**.
4. OBS will **only record Chrome and VS Code**. Your notes/script window will be 100% invisible to OBS even though it is open on your screen!

### Option C: Second Monitor Setup
* If you have a TV or second monitor connected, put the script on Monitor 2 and set OBS to record Monitor 1.

---

## ⏱️ Video Timeline Breakdown at a Glance

| Section | Topic | Screen To Show | Target Time |
|---|---|---|:---:|
| **Part 1** | Introduction & Live Gameplay Demo | Browser (`http://localhost:3000`) | `0:00 - 1:00` |
| **Part 2** | Version Control & Layered Architecture | VS Code Explorer + Terminal (`git branch/tag/test`) | `1:00 - 2:00` |
| **Part 3** | Event-Driven Architecture | VS Code (`event-bus.js`, `event-emitter.js`, `game.js`) | `2:00 - 3:00` |
| **Part 4** | Interoperability & Anti-Cheat Proxy | VS Code (`banana-api.service.js`) + DevTools | `3:00 - 4:15` |
| **Part 5** | Virtual Identity & Security | VS Code (`auth.service.js`, `app.js`, `game.service.js`) | `4:15 - 5:15` |
| **Part 6** | Conclusion & 24 Tests Passing | Terminal (`npm test`) + Leaderboard | `5:15 - 5:45` |

---

# 🎙️ Full Spoken Script & Screen Action Walkthrough

---

### ⏱️ 0:00 – 1:00 | Part 1: Introduction & Live Gameplay Demo

#### 🖥️ What to show on screen:
* Browser open to `http://localhost:3000`.
* Log in with an account, click **Play Now**, and solve 1 puzzle.

#### 🗣️ Spoken Script:
> *"Hello, my name is Sujal Kunwar, and this is my video demonstration of **Banana Brain**, a distributed web puzzle application developed for the Distributed Systems coursework at the University of Bedfordshire.*
>
> *(Action: Click 'Log In' and land on `/game.html`)*
>
> *Here on the live application, the browser communicates with our backend Express server. When I request a new challenge, our server contacts Dr. Marc Conrad's external Banana API, retrieves a mathematical puzzle, and presents it here in the interactive arena.*
>
> *(Action: Tap an answer on the on-screen number pad or keyboard)*
>
> *When I submit my answer, the system immediately stops the countdown timer, checks the response against the server-held secret, awards points with speed and streak multipliers, and updates my live statistics on the leaderboard.*
>
> *Over the next few minutes, I will evaluate the codebase across the four key module criteria: **Version Control**, **Event-Driven Architecture**, **Interoperability**, and **Virtual Identity**."*

---

### ⏱️ 1:00 – 2:00 | Part 2: Version Control & Code Organization (Criterion 1)

#### 🖥️ What to show on screen:
1. Switch window to **VS Code**.
2. Open file: [`src/services/game.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/game.service.js).
   * **Highlight Lines 5–10:** Show the clean imports of repositories and external adapters.
3. Open the **Integrated Terminal** in VS Code:
   * Run: `git branch -a`
   * Run: `git tag -l`

#### 🗣️ Spoken Script:
> *"Starting with Criterion 1: **Version Control and Code Organization**.*
>
> *Rather than writing a monolithic script where routing, database queries, and business logic are mixed together, I engineered a clean **4-tier Layered Architecture**.*
>
> *(Action: Point cursor at the VS Code explorer tree on the left)*
>
> *Here in `src/`, we have distinct layers: `routes/` for URL endpoints, `controllers/` for HTTP handling, `services/` for core business rules, and `repositories/` for isolated database interactions.*
>
> *(Action: Highlight Lines 5 to 10 in `src/services/game.service.js`)*
>
> *As seen in `game.service.js`, the service layer depends only on abstractions—it never calls the database driver directly. This achieves high cohesion, loose coupling, and allows us to swap databases without rewriting business logic.*
>
> *(Action: Switch to Terminal and run `git branch -a`)*
>
> *For version control, I used a strict **Feature Branching strategy** with 12 isolated feature branches, such as `feature/banana-api-adapter` and `feature/virtual-identity-auth`. No code was committed directly to `main`.*
>
> *(Action: Run `git tag -l` in terminal)*
>
> *I also implemented **Semantic Release Tagging** with 5 milestone tags—from `v0.1.0-scaffold` to `v1.2.0-firstclass`—ensuring reproducible deployments and easy rollbacks."*

---

### ⏱️ 2:00 – 3:00 | Part 3: Event-Driven Architecture (Criterion 2)

#### 🖥️ What to show on screen:
1. Open file: [`public/js/game.js`](file:///c:/Users/sujal/Desktop/SFE/public/js/game.js).
   * **Highlight Lines 48–68:** Show keypad `click` listeners.
   * **Highlight Line 163:** Show `setInterval` timer ticks.
2. Open file: [`src/events/event-emitter.js`](file:///c:/Users/sujal/Desktop/SFE/src/events/event-emitter.js).
   * **Highlight Lines 5–25:** Show `DomainEventEmitter` and `DOMAIN_EVENTS` constants.
3. Open file: [`src/events/event-handlers.js`](file:///c:/Users/sujal/Desktop/SFE/src/events/event-handlers.js).
   * **Highlight Lines 9–46:** Show subscribers for `challenge.started`, `answer.submitted`, and `score.updated`.

#### 🗣️ Spoken Script:
> *"Moving to Criterion 2: **Event-Driven Architectures**.*
>
> *Our system implements event-driven communication on both the client and server tiers.*
>
> *(Action: In `public/js/game.js`, scroll to lines 48–68 and line 163)*
>
> *On the client, user interactions—such as keypad button clicks, keyboard inputs, and countdown intervals via `setInterval`—trigger state changes. When the 180-second clock expires, it automatically fires `handleTimeExpired()`.*
>
> *(Action: Switch to `src/events/event-emitter.js` lines 18–25)*
>
> *On the server, we use Node.js's native `EventEmitter` in `event-emitter.js` to dispatch five core domain events: `challenge.started`, `answer.submitted`, `challenge.completed`, `score.updated`, and `user.registered`.*
>
> *(Action: Switch to `src/events/event-handlers.js` lines 9–46)*
>
> *Here in `event-handlers.js`, separate listeners subscribe to these events. When an answer is evaluated, the user receives an instantaneous response (<100ms). Secondary side-effects—like writing audit trails to `game_attempts` and recalculating leaderboard positions—execute asynchronously via events.*
>
> *This decouples our architecture and respects the Open/Closed Principle: I can attach new notification listeners or webhooks without changing a single line of game engine code."*

---

### ⏱️ 3:00 – 4:15 | Part 4: Interoperability & Anti-Cheat Proxy (Criterion 3)

#### 🖥️ What to show on screen:
1. Open file: [`src/services/banana-api.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/banana-api.service.js).
   * **Highlight Lines 27–45:** `fetchRawPuzzle()` outbound HTTPS request, redirect handling, and `AbortController` 8s timeout.
   * **Highlight Lines 71–80:** Offline resilience fallback fixtures (`FALLBACK_PUZZLES`).
2. Open file: [`src/repositories/challenge.repository.js`](file:///c:/Users/sujal/Desktop/SFE/src/repositories/challenge.repository.js).
   * **Highlight Lines 43–51:** `toPublic()` method showing that `solution` is strictly stripped.
3. Switch briefly to **Chrome DevTools (F12) Network Tab**:
   * Show response for `/api/game/challenges` containing only `imageUrl` and `id`, with **no solution field**.
4. Open file: [`src/config/database.js`](file:///c:/Users/sujal/Desktop/SFE/src/config/database.js).
   * **Highlight Lines 24–48:** MySQL connection pool with automatic SQLite fallback.

#### 🗣️ Spoken Script:
> *"Now for Criterion 3: **Interoperability**, which is one of the strongest technical components of this project.*
>
> *Our application bridges three distinct architectural boundaries: browser-to-server via REST/JSON, server-to-database via MySQL Binary Protocol, and server-to-external-API via HTTPS.*
>
> *(Action: In `src/services/banana-api.service.js`, highlight lines 27–45)*
>
> *Here in `banana-api.service.js`, our server interoperates with Dr. Marc Conrad's external PHP microservice. We enforce an 8-second `AbortController` timeout and follow HTTP redirects.*
>
> *(Action: Scroll down to lines 71–80 in `banana-api.service.js`)*
>
> *If the university server experiences network latency or goes offline, our circuit-breaker gracefully degrades to bundled sample puzzle fixtures, guaranteeing 100% application uptime.*
>
> *(Action: Switch to `src/repositories/challenge.repository.js` lines 43–51, then briefly show Chrome DevTools)*
>
> *Most importantly, I implemented a **Backend Proxy Adapter** to solve a critical security flaw: Dr. Conrad's API sends both the puzzle image and the numeric solution in a single JSON payload. If the browser called the API directly, players could cheat by opening Chrome DevTools and reading the answer.*
>
> *Our backend adapter intercepts the payload, securely saves the solution in the database, and transmits ONLY the sanitized image URL to the client. This also eliminates browser CORS restrictions.*
>
> *(Action: Switch to `src/config/database.js` lines 24–48)*
>
> *Finally, for database interoperability, we built a dual-driver engine that connects to MySQL on XAMPP port 3306, and seamlessly falls back to SQLite for zero-configuration local runs."*

---

### ⏱️ 4:15 – 5:15 | Part 5: Virtual Identity & Security (Criterion 4)

#### 🖥️ What to show on screen:
1. Open file: [`src/services/auth.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/auth.service.js).
   * **Highlight Lines 63–64:** `bcrypt.genSalt(10)` and `bcrypt.hash()`.
   * **Highlight Lines 104–106:** `bcrypt.compare()` constant-time comparison.
2. Open file: [`src/app.js`](file:///c:/Users/sujal/Desktop/SFE/src/app.js).
   * **Highlight Lines 48–61:** `express-session` with `httpOnly: true`, `sameSite: 'lax'`.
3. Open file: [`src/services/game.service.js`](file:///c:/Users/sujal/Desktop/SFE/src/services/game.service.js).
   * **Highlight Line 76:** `if (challenge.user_id !== userId) throw 403 Forbidden` (Anti-IDOR).
4. Open file: [`src/controllers/auth.controller.js`](file:///c:/Users/sujal/Desktop/SFE/src/controllers/auth.controller.js).
   * **Highlight Lines 13 & 36:** `req.session.regenerate()` (Session fixation protection).

#### 🗣️ Spoken Script:
> *"Criterion 4 covers **Virtual Identity and Application Security**.*
>
> *Each player's virtual identity is represented in our relational database, linking usernames, display preferences, and avatars to permanent game history and streaks.*
>
> *(Action: Highlight `src/services/auth.service.js` lines 63–64)*
>
> *For password protection, we use salted **Bcrypt hashing with 10 salt rounds**. I chose Bcrypt over fast hashes like SHA-256 or MD5 because fast hashes are vulnerable to GPU brute-force cracking. Bcrypt's adaptive work factor makes dictionary attacks computationally infeasible.*
>
> *(Action: Highlight `src/app.js` lines 48–61)*
>
> *For session identity, I chose **stateful signed session cookies** with `httpOnly: true` and `sameSite: 'lax'` instead of JWT tokens stored in `localStorage`. `localStorage` is vulnerable to JavaScript cross-site scripting (XSS) attacks. With `httpOnly` cookies, client-side scripts cannot access the token, and the server can instantly revoke sessions on logout.*
>
> *(Action: Highlight line 76 in `src/services/game.service.js`)*
>
> *To prevent Insecure Direct Object References (Anti-IDOR), line 76 verifies that the authenticated user owns the challenge before scoring.*
>
> *(Action: Highlight lines 13 and 36 in `src/controllers/auth.controller.js`)*
>
> *We also call `req.session.regenerate()` upon login and registration to completely prevent Session Fixation exploits."*

---

### ⏱️ 5:15 – 5:45 | Part 6: Automated Testing & Conclusion

#### 🖥️ What to show on screen:
1. Switch to the **Terminal in VS Code**.
   * Run: `npm test`
   * Allow all 24 unit and integration tests to pass on screen.
2. Switch to **Chrome**:
   * Show the `/leaderboard.html` page displaying player rankings, avatars, and streaks.

#### 🗣️ Spoken Script:
> *(Action: Run `npm test` in the terminal)*
>
> *"To ensure reliability and regression prevention, the entire system is verified by an automated test suite. As you can see, all 24 unit and integration tests pass with zero errors across 5 test suites.*
>
> *(Action: Switch back to Chrome on `/leaderboard.html`)*
>
> *In summary, **Banana Brain** demonstrates a robust, professional software engineering implementation: a decoupled Layered Architecture with Git feature branching, an asynchronous Event-Driven pipeline, secure REST Interoperability with solution withholding, and enterprise-grade Virtual Identity security.*
>
> *Thank you very much for watching."*

---

## 📋 Quick Pre-Recording Checklist (Do this 2 minutes before recording!)

- [ ] **Start the local server:** Open terminal, run `npm run dev` (Ensure `http://localhost:3000` loads).
- [ ] **Pre-open browser tabs:**
  - Tab 1: `http://localhost:3000/login.html` (Logged out or ready with test credentials).
  - Tab 2: `http://localhost:3000/leaderboard.html`.
- [ ] **Pre-open VS Code files in tabs (in order from left to right):**
  1. `src/services/game.service.js`
  2. `public/js/game.js`
  3. `src/events/event-emitter.js`
  4. `src/events/event-handlers.js`
  5. `src/services/banana-api.service.js`
  6. `src/repositories/challenge.repository.js`
  7. `src/config/database.js`
  8. `src/services/auth.service.js`
  9. `src/app.js`
  10. `src/controllers/auth.controller.js`
- [ ] **Prepare Terminal:** Have a terminal split open at the bottom of VS Code ready to run `git branch -a`, `git tag -l`, and `npm test`.
- [ ] **Check OBS Audio:** Speak a test sentence and check that the microphone green bar is moving and not peaking into red.
- [ ] **Hit Record:** Take a deep breath, speak at a calm, steady pace, and you will finish right at ~5:30!
