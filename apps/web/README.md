# Polaris Waitlist Landing Page

A premium, highly interactive Next.js 16 landing page and viral waitlist product for **Polaris**—the Autonomous AI Goal Orchestrator and MCP Action Layer.

## Tech Stack & Architecture

- **Core**: Next.js 16 (App Router, Turbopack) & React 19
- **Styling**: Vanilla CSS with custom design tokens, keyframes, glassmorphism templates, and responsive layouts inside `src/app/globals.css`
- **Fonts**: outfit (Display) & Plus Jakarta Sans (Sans) via `next/font/google`
- **Icons**: `lucide-react`
- **Database**: Zero-dependency filesystem JSON database at `data/waitlist.json` containing waitlist entries, referral tracking, queue positions, and timestamps.

## Features

1. **Autonomous Orchestration Simulator**:
   - Allows users to enter a custom intention or click one of the preset visions (e.g. launching a SaaS, running a marathon, building a habit app).
   - Decomposes the vision in real-time through a step-by-step terminal log simulation showing:
     - 🧠 Intent analysis & tree structure decomposition.
     - 🎯 Automatic generation of 3 key Milestones.
     - 🔥 Schedule matching for 3 daily Habits.
     - ⚠️ Excuse pattern pruning based on adaptive coaching profiles.
     - 🔌 Establishing MCP local filesystem workspace connectivity.
2. **Viral Waitlist Queue**:
   - Collects Name, Email, preferred Motivation Style (`gentle` - reminders, `direct` - metrics, `aggressive` - LLM roasts), and optional referral code.
   - Saves registrations securely in `data/waitlist.json`.
   - Protects against duplicate signups.
3. **Queue Position Booster & Referral System**:
   - Assigns a unique referral code (`POL-XXXXXX`) to every registrant.
   - Generates a custom copyable referral URL.
   - Moving up: For every friend who signs up using a referral link, the referrer moves up **3 positions** in the queue automatically.
4. **Queue Checker**:
   - Allows users to enter their email at the bottom of the page to check their spot, view their referral count, and copy their link again without re-registering.
5. **Interactive Accordion FAQ**:
   - Pure CSS/React toggle panels outlining what makes Polaris different, how MCP local execution security works, and beta cohort timelines.

## Getting Started

To run the web app in development:

```bash
# In the repository root
yarn web:dev
```

Open [http://localhost:3003](http://localhost:3003) (or the port outputted in the terminal) in your browser.

To build the production bundle:

```bash
yarn web:build
```
