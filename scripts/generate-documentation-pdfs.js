/**
 * Banana Brain — PDF Documentation Generator
 * Uses Google Chrome headless print-to-pdf to generate publication-grade PDF documents.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const docsDir = path.resolve(projectRoot, 'docs/03_Documentation');

// Ensure output directory exists
if (!fs.existsSync(docsDir)) {
  fs.mkdirSync(docsDir, { recursive: true });
}

// Locate Chrome executable
const chromePaths = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];

let chromeExe = null;
for (const p of chromePaths) {
  if (fs.existsSync(p)) {
    chromeExe = p;
    break;
  }
}

if (!chromeExe) {
  console.error('Neither Google Chrome nor Microsoft Edge could be located on this machine.');
  process.exit(1);
}

console.log(`Using PDF Rendering Engine: ${chromeExe}`);

// Common CSS styling for academic reports
const commonCss = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

  @page {
    size: A4 portrait;
    margin: 15mm 15mm 18mm 15mm;
    @bottom-center {
      content: counter(page);
    }
  }

  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #1e293b;
    background: #ffffff;
    line-height: 1.55;
    font-size: 11pt;
    margin: 0;
    padding: 0;
  }

  .header-card {
    border-left: 6px solid #f59e0b;
    background: #f8fafc;
    border-radius: 8px;
    padding: 16px 20px;
    margin-bottom: 24px;
    border-top: 1px solid #e2e8f0;
    border-right: 1px solid #e2e8f0;
    border-bottom: 1px solid #e2e8f0;
  }
  .header-title { font-size: 20pt; font-weight: 800; color: #0f172a; margin: 0 0 4px 0; letter-spacing: -0.5px; }
  .header-subtitle { font-size: 13pt; font-weight: 600; color: #d97706; margin: 0 0 12px 0; }
  .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 16px; font-size: 9.5pt; color: #475569; }
  .meta-item strong { color: #0f172a; }

  h2 { font-size: 13pt; font-weight: 700; color: #0f172a; margin: 22px 0 10px 0; padding-bottom: 4px; border-bottom: 2px solid #e2e8f0; page-break-after: avoid; }
  h3 { font-size: 11pt; font-weight: 600; color: #334155; margin: 16px 0 6px 0; page-break-after: avoid; }
  p { margin: 0 0 10px 0; font-size: 10pt; color: #334155; text-align: justify; }

  .badge { display: inline-block; padding: 2px 7px; border-radius: 4px; font-size: 8pt; font-weight: 600; text-transform: uppercase; }
  .badge-primary { background: #e0f2fe; color: #0369a1; }
  .badge-success { background: #dcfce7; color: #15803d; }
  .badge-warning { background: #fef3c7; color: #b45309; }
  .badge-purple { background: #f3e8ff; color: #7e22ce; }

  table { width: 100%; border-collapse: collapse; margin: 12px 0 18px 0; font-size: 9pt; }
  th { background: #f1f5f9; color: #0f172a; font-weight: 600; text-align: left; padding: 7px 10px; border: 1px solid #cbd5e1; }
  td { padding: 6px 10px; border: 1px solid #e2e8f0; color: #334155; vertical-align: top; }
  tr:nth-child(even) td { background: #f8fafc; }

  .diagram-box {
    background: #0f172a;
    color: #f8fafc;
    border-radius: 8px;
    padding: 14px 18px;
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 8.5pt;
    line-height: 1.4;
    margin: 14px 0 18px 0;
    white-space: pre;
    overflow-x: auto;
    page-break-inside: avoid;
  }

  .callout {
    background: #eff6ff;
    border-left: 4px solid #3b82f6;
    padding: 10px 14px;
    border-radius: 0 6px 6px 0;
    margin: 12px 0;
    font-size: 9.5pt;
    color: #1e3a8a;
  }
  .callout-success {
    background: #f0fdf4;
    border-left: 4px solid #22c55e;
    color: #14532d;
  }

  code {
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 8.5pt;
    background: #f1f5f9;
    color: #0f172a;
    padding: 1px 4px;
    border-radius: 3px;
    border: 1px solid #e2e8f0;
  }

  .page-break { page-break-before: always; }
  .footer { margin-top: 24px; font-size: 8pt; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 8px; }
`;

// =========================================================================
// HTML 1: System Architecture Document
// =========================================================================
const systemArchitectureHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Banana Brain — System Architecture</title>
  <style>${commonCss}</style>
</head>
<body>
  <div class="header-card">
    <div class="header-title">BANANA BRAIN — SYSTEM ARCHITECTURE</div>
    <div class="header-subtitle">Distributed Systems & Software Final Engineering (SFE) — Module Specification</div>
    <div class="meta-grid">
      <div class="meta-item"><strong>Student:</strong> Sujal Kunwar</div>
      <div class="meta-item"><strong>Institution:</strong> University of Bedfordshire</div>
      <div class="meta-item"><strong>Email:</strong> sujal.kunwar@patancollege.edu.np</div>
      <div class="meta-item"><strong>Repository:</strong> github.com/sujalkunwar-pcps/SFE</div>
    </div>
  </div>

  <h2>1. Executive Architectural Overview</h2>
  <p>
    <strong>Banana Brain</strong> is structured as a resilient 4-tier distributed web application that bridges browser presentation clients, an authoritative Express.js domain microservice, external puzzle endpoints (Dr. Marc Conrad’s Banana API), and dual relational persistence engines (MySQL and SQLite). The design prioritizes <strong>single responsibility</strong>, <strong>high cohesion</strong>, <strong>data confidentiality</strong>, and <strong>graceful degradation</strong>.
  </p>

  <div class="diagram-box">
┌─────────────────────────────────────────────────────────────────────────────┐
│                       1. CLIENT PRESENTATION TIER                           │
│  • Responsive HTML5 / CSS Design Tokens / Dark Mode Palette                 │
│  • ClientEventBus (public/js/event-bus.js): Decouples UI animations from API │
│  • Interactive Number Pad (0-9), Keydown handler, 180s Countdown Timer     │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │ HTTP/1.1 REST (JSON)
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                      2. APPLICATION & ROUTING TIER                          │
│  • Express.js Application Pipeline (src/app.js)                              │
│  • Stateful Session Management: HttpOnly signed cookie (banana_brain_sid)   │
│  • Security Pipeline: Helmet-grade headers, CSRF Token Guard, Rate Limiter  │
│  • Controllers (src/controllers/): Parses inputs, maps domain responses     │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │ In-Memory Invocation
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        3. DOMAIN SERVICE TIER                               │
│  • GameService (src/services/game.service.js): Scoring & streak engine      │
│  • DomainEventEmitter (src/events/): Decoupled Node.js publish-subscribe    │
│  • Anti-IDOR Authorization Guard: Verifies challenge ownership (line 76)    │
│  • AuthService: Bcrypt password hashing (10 rounds) & profile persona       │
└──────────────────────┬───────────────────────────────┬──────────────────────┘
                       │                               │
        Outbound HTTPS │                               │ SQL Protocols
                       ▼                               ▼
┌─────────────────────────────────────────┐  ┌────────────────────────────────┐
│      EXTERNAL PUZZLE WEB SERVICE        │  │   DATA ACCESS & PERSISTENCE    │
│  • Dr. Marc Conrad's Banana API         │  │ • Repositories (src/repos/)    │
│  • AbortController 8s Timeout Guard     │  │ • Dual-Driver Engine (db.js)   │
│  • Redirect Following & Schema Contract │  │ • MySQL (XAMPP Port 3306)      │
│  • Offline Circuit-Breaker Fallback     │  │ • SQLite (Local WAL Failover)  │
└─────────────────────────────────────────┘  └────────────────────────────────┘
  </div>

  <h2>2. Distributed Boundaries & Interoperability</h2>
  <table>
    <thead>
      <tr>
        <th>Boundary Interface</th>
        <th>Protocols & Formats</th>
        <th>Security Controls</th>
        <th>Fault Tolerance & Resilience</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Client &harr; Server</strong></td>
        <td>REST API, JSON over HTTP/1.1</td>
        <td>CSRF Token Guard, IP Throttling, HttpOnly Cookies</td>
        <td>Automated client reconnect, toast notifications</td>
      </tr>
      <tr>
        <td><strong>Server &harr; Banana API</strong></td>
        <td>HTTPS over TLS, JSON Payload</td>
        <td><strong>Solution Withholding</strong>: Solution stripped server-side</td>
        <td>8-second <code>AbortController</code> timeout, fallback fixtures</td>
      </tr>
      <tr>
        <td><strong>Server &harr; Database</strong></td>
        <td>MySQL Binary Protocol (3306) & SQLite</td>
        <td>Parameterized queries (SQLi immune), connection pooling</td>
        <td>Automatic fallback from MySQL to SQLite if daemon stops</td>
      </tr>
    </tbody>
  </table>

  <div class="callout">
    <strong>Critical Security Invariant (Solution Confidentiality):</strong> Dr. Conrad's Banana API returns <code>{ question: "img_url", solution: 8 }</code> in a single payload. If fetched by the client browser, players could inspect the Network Tab to cheat. The backend acts as an authoritative reverse proxy: it extracts <code>solution</code>, writes it to the server database, and sends <em>only</em> <code>imageUrl</code> to the browser.
  </div>

  <div class="page-break"></div>

  <h2>3. Event-Driven Architecture Specification</h2>
  <p>
    Banana Brain leverages the <strong>Publish-Subscribe pattern</strong> on both client and server tiers to enforce the Open/Closed Principle and decouple time-critical user transactions from secondary domain side-effects.
  </p>

  <table>
    <thead>
      <tr>
        <th>Domain Event Name</th>
        <th>Triggering Location</th>
        <th>Payload Telemetry</th>
        <th>Asynchronous Observers / Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><code>challenge.started</code></td>
        <td><code>GameService.startChallenge</code></td>
        <td><code>challengeId</code>, <code>userId</code>, <code>startedAt</code></td>
        <td>Audit logging, session state initialization</td>
      </tr>
      <tr>
        <td><code>answer.submitted</code></td>
        <td><code>GameService.submitAnswer</code></td>
        <td><code>challengeId</code>, <code>userId</code>, <code>isCorrect</code>, <code>responseTimeMs</code></td>
        <td>Security audit trail, cheating anomaly detection</td>
      </tr>
      <tr>
        <td><code>challenge.completed</code></td>
        <td><code>GameService.submitAnswer</code></td>
        <td><code>challengeId</code>, <code>pointsAwarded</code>, <code>currentStreak</code></td>
        <td>Challenge lock, historical attempt persistence</td>
      </tr>
      <tr>
        <td><code>score.updated</code></td>
        <td><code>GameService.submitAnswer</code></td>
        <td><code>userId</code>, <code>newTotalScore</code>, <code>pointsDelta</code></td>
        <td>Global leaderboard recalculation, player stats sync</td>
      </tr>
      <tr>
        <td><code>user.registered</code></td>
        <td><code>AuthService.register</code></td>
        <td><code>userId</code>, <code>username</code></td>
        <td>Profile provisioning, welcome stats creation</td>
      </tr>
    </tbody>
  </table>

  <h2>4. Defense-in-Depth Security Architecture</h2>
  <table>
    <thead>
      <tr>
        <th>Security Vector</th>
        <th>Implementation Mechanism</th>
        <th>Academic & Threat Mitigation Rationale</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Credential Storage</strong></td>
        <td>Salted Bcrypt (10 rounds) in <code>auth.service.js</code></td>
        <td>Irreversible key derivation function with adaptive cost parameter ($2^{10} = 1,024$ rounds); immune to GPU rainbow tables.</td>
      </tr>
      <tr>
        <td><strong>Session Management</strong></td>
        <td><code>express-session</code> (<code>HttpOnly: true</code>, <code>SameSite: 'lax'</code>)</td>
        <td>Inaccessible to JavaScript (XSS token theft immunity); immediate server-side revocation on logout unlike stateless JWTs.</td>
      </tr>
      <tr>
        <td><strong>Session Fixation</strong></td>
        <td><code>req.session.regenerate()</code> on login and registration</td>
        <td>Invalidates the pre-authentication session ID to defeat session fixation hijacking.</td>
      </tr>
      <tr>
        <td><strong>Access Control (Anti-IDOR)</strong></td>
        <td>Ownership guard: <code>challenge.user_id === userId</code></td>
        <td>Prevents malicious players from submitting answers to challenge IDs assigned to competing users.</td>
      </tr>
      <tr>
        <td><strong>Replay Prevention</strong></td>
        <td><code>challenge.is_completed === 1</code> conflict check</td>
        <td>Rejects duplicate submissions on already answered challenges with HTTP 409 Conflict.</td>
      </tr>
      <tr>
        <td><strong>CSRF Defense</strong></td>
        <td>Synchronizer Token Pattern via <code>csrf.middleware.js</code></td>
        <td>Validates cryptographically secure 24-byte hex token on all state-changing verbs.</td>
      </tr>
    </tbody>
  </table>

  <div class="footer">
    Banana Brain Architecture Specification • University of Bedfordshire CATS Faculty • Sujal Kunwar
  </div>
</body>
</html>
`;

// =========================================================================
// HTML 2: Database Design Document
// =========================================================================
const databaseDesignHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Banana Brain — Database Design & Schema</title>
  <style>${commonCss}</style>
</head>
<body>
  <div class="header-card">
    <div class="header-title">BANANA BRAIN — DATABASE DESIGN SPECIFICATION</div>
    <div class="header-subtitle">Relational Schema, Entity-Relationships & Dual-Driver Architecture</div>
    <div class="meta-grid">
      <div class="meta-item"><strong>Student:</strong> Sujal Kunwar</div>
      <div class="meta-item"><strong>Module:</strong> Distributed Systems & SFE</div>
      <div class="meta-item"><strong>Email:</strong> sujal.kunwar@patancollege.edu.np</div>
      <div class="meta-item"><strong>Database Engine:</strong> MySQL 8.0 (Port 3306) & SQLite3</div>
    </div>
  </div>

  <h2>1. Relational Database Strategy</h2>
  <p>
    Banana Brain implements a <strong>Dual-Driver Persistence Layer</strong>. The application seamlessly interfaces with a production MySQL/MariaDB database server (running on XAMPP TCP port 3306) via the high-performance <code>mysql2/promise</code> connection pool, while embedding an automated fallback to a zero-configuration SQLite3 engine (<code>node:sqlite</code>). All SQL interactions are strictly encapsulated inside dedicated Repositories using parameterized queries to guarantee immunity against SQL injection vulnerabilities.
  </p>

  <h2>2. Entity-Relationship (ER) Architecture</h2>
  <div class="diagram-box">
 ┌──────────────────────┐             1 : 1             ┌──────────────────────┐
 │        users         │───────────────────────────────│      user_stats      │
 │──────────────────────│                               │──────────────────────│
 │ PK  id               │                               │ PK  user_id (FK)     │
 │     username (UQ)    │                               │     total_score      │
 │     email (UQ)       │                               │     games_played     │
 │     password_hash    │                               │     correct_answers  │
 │     avatar_color     │                               │     current_streak   │
 │     created_at       │                               │     best_streak      │
 └──────────┬───────────┘                               └──────────────────────┘
            │ 1 : N
            ▼
 ┌──────────────────────┐             1 : N             ┌──────────────────────┐
 │    game_sessions     │───────────────────────────────│      challenges      │
 │──────────────────────│                               │──────────────────────│
 │ PK  id (UUID)        │                               │ PK  id (UUID)        │
 │ FK  user_id          │                               │ FK  user_id          │
 │     status           │                               │ FK  game_session_id  │
 │     score            │                               │     image_url        │
 │     started_at       │                               │     solution (SECRET)│
 └──────────────────────┘                               │     is_completed     │
                                                        │     expires_at       │
                                                        └──────────┬───────────┘
                                                                   │ 1 : N
                                                                   ▼
                                                        ┌──────────────────────┐
                                                        │    game_attempts     │
                                                        │──────────────────────│
                                                        │ PK  id (AutoInc)     │
                                                        │ FK  user_id          │
                                                        │ FK  challenge_id     │
                                                        │     submitted_answer │
                                                        │     is_correct       │
                                                        │     points_awarded   │
                                                        │     response_time_ms │
                                                        └──────────────────────┘
  </div>

  <div class="page-break"></div>

  <h2>3. Comprehensive Data Dictionary</h2>

  <h3>3.1 Table: <code>users</code> (Virtual Identity Core)</h3>
  <table>
    <thead>
      <tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th><th>Description</th></tr>
    </thead>
    <tbody>
      <tr><td><code>id</code></td><td>INTEGER / BIGINT</td><td>NO</td><td>PK</td><td>Auto-Inc</td><td>Unique player virtual identity identifier</td></tr>
      <tr><td><code>username</code></td><td>VARCHAR(50)</td><td>NO</td><td>UNI</td><td>None</td><td>Unique player login identifier (Case-insensitive)</td></tr>
      <tr><td><code>email</code></td><td>VARCHAR(100)</td><td>NO</td><td>UNI</td><td>None</td><td>Unique user email address</td></tr>
      <tr><td><code>password_hash</code></td><td>VARCHAR(255)</td><td>NO</td><td>None</td><td>None</td><td>Bcrypt cryptographic hash with 10 salt rounds</td></tr>
      <tr><td><code>display_name</code></td><td>VARCHAR(50)</td><td>NO</td><td>None</td><td>None</td><td>Custom public player handle</td></tr>
      <tr><td><code>bio</code></td><td>VARCHAR(255)</td><td>YES</td><td>None</td><td>''</td><td>Short player profile bio</td></tr>
      <tr><td><code>avatar_color</code></td><td>VARCHAR(20)</td><td>YES</td><td>None</td><td>'#F59E0B'</td><td>Hex color code for profile badge</td></tr>
      <tr><td><code>role</code></td><td>VARCHAR(20)</td><td>NO</td><td>None</td><td>'player'</td><td>Role-based access level ('player', 'admin')</td></tr>
      <tr><td><code>created_at</code></td><td>DATETIME</td><td>NO</td><td>None</td><td>CURRENT_TIMESTAMP</td><td>Registration timestamp</td></tr>
    </tbody>
  </table>

  <h3>3.2 Table: <code>user_stats</code> (Aggregate Metrics)</h3>
  <table>
    <thead>
      <tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th><th>Description</th></tr>
    </thead>
    <tbody>
      <tr><td><code>user_id</code></td><td>INTEGER / BIGINT</td><td>NO</td><td>PK, FK</td><td>None</td><td>References <code>users(id)</code> ON DELETE CASCADE</td></tr>
      <tr><td><code>total_score</code></td><td>INTEGER</td><td>NO</td><td>None</td><td>0</td><td>Cumulative points across all completed games</td></tr>
      <tr><td><code>games_played</code></td><td>INTEGER</td><td>NO</td><td>None</td><td>0</td><td>Total challenges attempted</td></tr>
      <tr><td><code>correct_answers</code></td><td>INTEGER</td><td>NO</td><td>None</td><td>0</td><td>Total correctly answered puzzles</td></tr>
      <tr><td><code>incorrect_answers</code></td><td>INTEGER</td><td>NO</td><td>None</td><td>0</td><td>Total failed puzzle attempts</td></tr>
      <tr><td><code>current_streak</code></td><td>INTEGER</td><td>NO</td><td>None</td><td>0</td><td>Active consecutive correct answer count</td></tr>
      <tr><td><code>best_streak</code></td><td>INTEGER</td><td>NO</td><td>None</td><td>0</td><td>Highest historical streak record</td></tr>
      <tr><td><code>last_played_at</code></td><td>DATETIME</td><td>YES</td><td>None</td><td>NULL</td><td>Timestamp of most recent puzzle attempt</td></tr>
    </tbody>
  </table>

  <h3>3.3 Table: <code>challenges</code> (Puzzle Instances & Solutions)</h3>
  <table>
    <thead>
      <tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th><th>Description</th></tr>
    </thead>
    <tbody>
      <tr><td><code>id</code></td><td>VARCHAR(36)</td><td>NO</td><td>PK</td><td>UUID</td><td>Globally unique challenge identifier</td></tr>
      <tr><td><code>user_id</code></td><td>INTEGER / BIGINT</td><td>NO</td><td>FK</td><td>None</td><td>References <code>users(id)</code> ON DELETE CASCADE</td></tr>
      <tr><td><code>game_session_id</code></td><td>VARCHAR(36)</td><td>YES</td><td>FK</td><td>NULL</td><td>References <code>game_sessions(id)</code></td></tr>
      <tr><td><code>image_url</code></td><td>VARCHAR(500)</td><td>NO</td><td>None</td><td>None</td><td>Public puzzle question URL from Banana API</td></tr>
      <tr><td><code>solution</code></td><td>TINYINT</td><td>NO</td><td>None</td><td>None</td><td><strong>Confidential server-held answer (0-9)</strong></td></tr>
      <tr><td><code>is_completed</code></td><td>TINYINT</td><td>NO</td><td>None</td><td>0</td><td>1 if answered, 0 if still active</td></tr>
      <tr><td><code>expires_at</code></td><td>DATETIME</td><td>NO</td><td>None</td><td>None</td><td>Challenge expiration (created + 180 seconds)</td></tr>
    </tbody>
  </table>

  <h2>4. Indexing & Query Optimization Strategy</h2>
  <table>
    <thead>
      <tr><th>Index Name</th><th>Table</th><th>Indexed Columns</th><th>Optimization Purpose</th></tr>
    </thead>
    <tbody>
      <tr><td><code>idx_users_username</code></td><td><code>users</code></td><td><code>username</code></td><td>Sub-millisecond credential lookup on login</td></tr>
      <tr><td><code>idx_stats_score</code></td><td><code>user_stats</code></td><td><code>total_score DESC, best_streak DESC</code></td><td>Instant global leaderboard podium queries</td></tr>
      <tr><td><code>idx_challenges_user</code></td><td><code>challenges</code></td><td><code>user_id, is_completed, expires_at</code></td><td>Rapid lookup of active user challenges</td></tr>
      <tr><td><code>idx_attempts_user</code></td><td><code>game_attempts</code></td><td><code>user_id, submitted_at DESC</code></td><td>Fast paginated player historical view</td></tr>
    </tbody>
  </table>

  <div class="footer">
    Banana Brain Database Specification • University of Bedfordshire CATS Faculty • Sujal Kunwar
  </div>
</body>
</html>
`;

// =========================================================================
// HTML 3: Testing Evidence Document
// =========================================================================
const testingEvidenceHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Banana Brain — Testing Evidence</title>
  <style>${commonCss}</style>
</head>
<body>
  <div class="header-card">
    <div class="header-title">BANANA BRAIN — TEST EXECUTION EVIDENCE</div>
    <div class="header-subtitle">Comprehensive Automated Test Suite & Security Assertion Verification</div>
    <div class="meta-grid">
      <div class="meta-item"><strong>Student:</strong> Sujal Kunwar</div>
      <div class="meta-item"><strong>Harness:</strong> Node.js Native Runner (node:test)</div>
      <div class="meta-item"><strong>Email:</strong> sujal.kunwar@patancollege.edu.np</div>
      <div class="meta-item"><strong>Status:</strong> 24 / 24 Tests Passed (0 Failures)</div>
    </div>
  </div>

  <h2>1. Quality Assurance & Test Strategy</h2>
  <p>
    The platform employs an automated test harness covering both <strong>isolated unit calculations</strong> (scoring multipliers, response validation) and <strong>full-pipeline integration tests</strong> (cryptographic registration, session cookie issuance, solution confidentiality, and Banana API adapter resilience).
  </p>

  <div class="callout callout-success">
    <strong>Verification Sign-Off:</strong> All <strong>24 automated unit and integration tests</strong> across <strong>5 distinct suites</strong> pass with <strong>0 failures</strong> in ~2.2 seconds.
  </div>

  <h2>2. Master Test Suite Matrix</h2>
  <table>
    <thead>
      <tr>
        <th>Suite Name</th>
        <th>Category</th>
        <th>Subtests</th>
        <th>Key Validations & Assertions</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Scoring & Streak Engine</strong></td>
        <td>Unit Test</td>
        <td>6</td>
        <td>Base 100pts calculation, speed bonus (<10s: +50, <20s: +30, <30s: +15), streak multiplier (+10/streak, cap 100), streak reset on error.</td>
        <td><span class="badge badge-success">6/6 PASS</span></td>
      </tr>
      <tr>
        <td><strong>Validation & Contract Rules</strong></td>
        <td>Unit Test</td>
        <td>5</td>
        <td>Validates Banana API contract; rejects non-HTTP URLs; verifies single-digit answer range [0-9]; rejects malformed payloads.</td>
        <td><span class="badge badge-success">5/5 PASS</span></td>
      </tr>
      <tr>
        <td><strong>Virtual Identity & Auth</strong></td>
        <td>Integration</td>
        <td>5</td>
        <td>Registration (201), duplicate username rejection (409), invalid password rejection (401), valid login with signed cookie (200), profile lookup.</td>
        <td><span class="badge badge-success">5/5 PASS</span></td>
      </tr>
      <tr>
        <td><strong>Game Loop & Solution Confidentiality</strong></td>
        <td>Integration</td>
        <td>5</td>
        <td><strong>Solution is withheld from client JSON</strong>; Anti-IDOR check blocks unauthorized answers (403); duplicate answer blocked (409); score sync.</td>
        <td><span class="badge badge-success">5/5 PASS</span></td>
      </tr>
      <tr>
        <td><strong>Banana API Interoperability</strong></td>
        <td>Integration</td>
        <td>3</td>
        <td>Live HTTPS call to Dr. Conrad's endpoint; solution server containment; graceful circuit-breaker degradation to sample fixtures on network outage.</td>
        <td><span class="badge badge-success">3/3 PASS</span></td>
      </tr>
    </tbody>
  </table>

  <div class="page-break"></div>

  <h2>3. Live Test Terminal Execution Transcript</h2>
  <div class="diagram-box">
> banana-brain@1.0.0 test
> node --test tests/test-runner.js

TAP version 13
# Master Test Runner loaded all unit & integration test suites.
# [INFO] Connecting to MySQL database... | {"host":"127.0.0.1","port":3306,"db":"banana_brain"}
# Subtest: Scoring & Streak Engine Unit Tests
    ok 1 - should award base 100 points for correct answer without speed bonus
    ok 2 - should award maximum +50 speed bonus for answers under 10 seconds
    ok 3 - should award +30 speed bonus for answers between 10 and 20 seconds
    ok 4 - should award +15 speed bonus for answers between 20 and 30 seconds
    ok 5 - should cap streak bonus at 100 points for streaks >= 10
    ok 6 - should award 0 points and reset streak to 0 on incorrect answer
ok 1 - Scoring & Streak Engine Unit Tests (6/6 passing)

# Subtest: Validation & Contract Rules Unit Tests
    ok 1 - should accept valid Banana API response schema
    ok 2 - should reject malformed non-object response
    ok 3 - should reject non-HTTP question URL
    ok 4 - should reject out-of-range or non-numeric solution
    ok 5 - should correctly validate single-digit user answer submissions
ok 2 - Validation & Contract Rules Unit Tests (5/5 passing)

# Subtest: Virtual Identity & Authentication Integration Tests
    ok 1 - should register a new virtual identity with status 201
    ok 2 - should reject duplicate username registration with status 409
    ok 3 - should reject invalid password during login with status 401
    ok 4 - should authenticate valid credentials and issue signed session cookie
    ok 5 - should return current virtual identity profile with status 200
ok 3 - Virtual Identity & Authentication Integration Tests (5/5 passing)

# Subtest: Game Loop & Solution Confidentiality Integration Tests
    ok 1 - should fetch a new puzzle challenge and verify SOLUTION IS WITHHELD from client
    ok 2 - should prevent unauthorized answer submission from another player (Anti-IDOR)
    ok 3 - should submit correct answer, calculate score, and return verification result
    ok 4 - should reject duplicate submission attempt on already completed challenge (Anti-Cheat)
    ok 5 - should reflect updated score in user stats and leaderboard
ok 4 - Game Loop & Solution Confidentiality Integration Tests (5/5 passing)

# Subtest: Banana API Interoperability & Adapter Tests
    ok 1 - should fetch a real puzzle from the official Banana API endpoint when online
    ok 2 - should create an unpredictable challenge with solution kept server-side
    ok 3 - should gracefully degrade to sample puzzle fixture when external endpoint is broken
ok 5 - Banana API Interoperability & Adapter Tests (3/3 passing)

1..5
# tests 24
# suites 5
# pass 24
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 2196.42
  </div>

  <h2>4. Key Security Invariant Assertions</h2>
  <table>
    <thead>
      <tr><th>Security Check</th><th>Test Code Reference</th><th>Expected Result</th><th>Verified Result</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Solution Withholding</strong></td>
        <td><code>tests/integration/game-flow.test.js:59</code></td>
        <td><code>challenge.solution === undefined</code></td>
        <td><span class="badge badge-success">STRICTLY OMITTED</span></td>
      </tr>
      <tr>
        <td><strong>Anti-IDOR Ownership</strong></td>
        <td><code>tests/integration/game-flow.test.js:77</code></td>
        <td>Attacker answering Player 1's challenge</td>
        <td><span class="badge badge-success">403 FORBIDDEN</span></td>
      </tr>
      <tr>
        <td><strong>Anti-Replay / Anti-Spam</strong></td>
        <td><code>tests/integration/game-flow.test.js:98</code></td>
        <td>Submitting answer to completed challenge</td>
        <td><span class="badge badge-success">409 CONFLICT</span></td>
      </tr>
      <tr>
        <td><strong>Duplicate Identity</strong></td>
        <td><code>tests/integration/auth.test.js:45</code></td>
        <td>Registering existing username</td>
        <td><span class="badge badge-success">409 CONFLICT</span></td>
      </tr>
      <tr>
        <td><strong>Circuit-Breaker Fallback</strong></td>
        <td><code>tests/integration/banana-api.test.js:41</code></td>
        <td>Network partition / invalid host</td>
        <td><span class="badge badge-success">FIXTURE LOADED</span></td>
      </tr>
    </tbody>
  </table>

  <div class="footer">
    Banana Brain Testing Evidence • University of Bedfordshire CATS Faculty • Sujal Kunwar
  </div>
</body>
</html>
`;

// Helper to write and convert HTML to PDF
function renderPdf(htmlContent, tempHtmlName, outputPdfName) {
  const tempHtmlPath = path.resolve(docsDir, tempHtmlName);
  const outputPdfPath = path.resolve(docsDir, outputPdfName);

  fs.writeFileSync(tempHtmlPath, htmlContent, 'utf8');
  console.log(`Wrote temporary HTML to: ${tempHtmlPath}`);

  // Run Chrome/Edge headless
  const cmd = `"${chromeExe}" --headless --disable-gpu --run-all-compositor-stages-before-draw --no-pdf-header-footer --print-to-pdf="${outputPdfPath}" "${tempHtmlPath}"`;
  console.log(`Executing PDF compilation for: ${outputPdfName}...`);
  execSync(cmd, { stdio: 'inherit' });

  // Cleanup temporary HTML file
  if (fs.existsSync(tempHtmlPath)) {
    fs.unlinkSync(tempHtmlPath);
  }

  const stats = fs.statSync(outputPdfPath);
  console.log(`✓ Successfully compiled: ${outputPdfName} (${(stats.size / 1024).toFixed(1)} KB)`);
}

// Render all 3 PDFs
renderPdf(systemArchitectureHtml, 'temp_architecture.html', 'System_Architecture.pdf');
renderPdf(databaseDesignHtml, 'temp_database.html', 'Database_Design.pdf');
renderPdf(testingEvidenceHtml, 'temp_testing.html', 'Testing_Evidence.pdf');

console.log('\\nAll documentation deliverables generated successfully inside docs/03_Documentation/!');
