# PRIMAL // SYSTEM ARCHITECTURE & ROADMAP

> **Status:** CONFIDENTIAL  
> **Version:** 1.0.0  
> **Architect:** SYSTEM_CORE

---

## 1. TECHNICAL STACK ("The Predator Suite")

We prioritize **velocity** and **scalability**. The stack is fully typed (TypeScript) end-to-end to prevent runtime errors.

| Layer | Technology | Justification |
| :--- | :--- | :--- |
| **Client** | **Next.js 14 (App Router)** | SSR for speed, easy API routes, React ecosystem dominance. |
| **Styling** | **Tailwind CSS + Framer Motion** | "Tactical" styling requires rapid iteration. Framer handles complex HUD animations. |
| **Database** | **Supabase (PostgreSQL)** | Relational data integrity (Users -> Logs) + Built-in Auth + Realtime Websockets. |
| **Backend** | **Serverless Functions (Vercel)** | Zero DevOps. Scales from 10 to 10M users automatically. |
| **AI Model** | **Gemini 1.5 Flash** | Low latency, low cost, massive context window for analyzing long-term user history. |
| **Mobile** | **Capacitor (Ionic)** | Wraps the Next.js web app into a native iOS/Android binary without rewriting code. |

---

## 2. DATABASE SCHEMA (PostgreSQL)

### `users`
*   `id`: UUID (Primary Key)
*   `username`: String (Unique)
*   `archetype`: Enum (Warlord, Monk, etc.)
*   `level`: Integer (Gamification)
*   `current_streak`: Integer
*   `created_at`: Timestamp

### `daily_logs`
*   `id`: UUID
*   `user_id`: UUID (Foreign Key)
*   `date`: Date
*   `sleep_hours`: Float
*   `stress_level`: Integer (1-10)
*   `diet_score`: Integer (1-10)
*   `protocol_completed`: Boolean
*   `notes`: Text

### `biometrics_snapshot` (AI Generated)
*   `id`: UUID
*   `user_id`: UUID
*   `analysis_date`: Timestamp
*   `estimated_testosterone`: Integer
*   `cortisol_index`: String
*   `ai_summary`: Text

### `warbands` (Social)
*   `id`: UUID
*   `name`: String
*   `code`: String (Referral Code)
*   `leader_id`: UUID

---

## 3. AI LOGIC & INFERENCE PIPELINE

We do not use AI for everything to save latency. We use a **Hybrid Logic System**.

1.  **Deterministic Logic (The Skeleton):**
    *   *XP Calculation:* `(Sleep * 10) + (Workout * 20)` is calculated by simple math, not AI.
    *   *Streak Logic:* Simple database queries.

2.  **Generative Logic (The Muscle):**
    *   *Biomarker Estimation:* We feed 7 days of `daily_logs` into Gemini.
    *   *Prompt:* "Based on 7 days of poor sleep and high stress, estimate T-levels relative to baseline."
    *   *Coaching:* Chat interface sends context-aware prompts based on `archetype`.

3.  **Optimization Strategy:**
    *   **Debouncing:** Only analyze profiles once per 24 hours or upon significant data change.
    *   **Caching:** Store the `AnalysisResult` JSON in the database. Serve from DB on page load.

---

## 4. MVP FEATURE ROADMAP (90 Days)

### PHASE 1: FOUNDATION (Days 0-30)
*   **Objective:** Functional Data Logging.
*   [x] Basic UI Shell (Tactical HUD).
*   [ ] **Supabase Integration:** Auth (Google/Apple) and User Tables.
*   [ ] **Daily Protocol:** Interactive checklist with persistence.
*   [ ] **Onboarding:** Save archetype and baseline stats to DB.

### PHASE 2: INTELLIGENCE (Days 31-60)
*   **Objective:** AI Value Proposition.
*   [ ] **Gemini Hookup:** Connect `daily_logs` to AI Analysis service.
*   [ ] **Trajectory Graph:** Visualize "Current Path" vs "Optimized Path" using real data.
*   [ ] **Chat Coach:** Enable conversational history with the AI persona.
*   [ ] **Push Notifications:** Reminders for "Protocol Checks" (via OneSignal).

### PHASE 3: VIRALITY (Days 61-90)
*   **Objective:** Growth Loops.
*   [ ] **Dossier Generator:** Render HTML Canvas images of user stats for Instagram Stories.
*   [ ] **Warband System:** Referral codes that unlock "Black Ops" features.
*   [ ] **Leaderboards:** Global ranking based on `streak` and `level`.
*   [ ] **App Store Deployment:** Wrap with Capacitor and submit to Apple/Google.

---

## 5. SCALABILITY & SECURITY

1.  **Row Level Security (RLS):** Enabled on Supabase. Users can ONLY read/write their own data.
2.  **Rate Limiting:** Upstash (Redis) to limit AI calls to 50/day per user (Free Tier) to prevent API abuse.
3.  **Edge Caching:** Cache the static dashboard assets on the Edge to ensure sub-100ms load times globally.

---

**DEPLOYMENT COMMAND:**
`npm run build` -> Deploys to Vercel Network.
