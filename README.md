# 🚀 Deadline Guardian AI

<div align="center">

### 🧠 Your Autonomous AI Chief of Staff

*Plan Smarter. Execute Faster. Never Miss a Deadline Again.*

[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge\&logo=react)]()
[![Node.js](https://img.shields.io/badge/Node.js-Backend-green?style=for-the-badge\&logo=node.js)]()
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Firestore-orange?style=for-the-badge\&logo=firebase)]()
[![Gemini](https://img.shields.io/badge/Google-Gemini%20AI-blue?style=for-the-badge\&logo=google)]()
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge\&logo=vercel)]()

</div>

---

## 🌟 Overview

Deadline Guardian AI is a next-generation AI-powered productivity platform designed to help students, professionals, creators, and teams stay ahead of deadlines.

Unlike traditional task managers that rely on passive reminders, Deadline Guardian AI actively assists users by planning work, prioritizing tasks, generating schedules, monitoring progress, and intelligently recovering from missed deadlines.

Think of it as an **AI Chief of Staff** that continuously works alongside you to ensure important work gets completed on time.

---

## 🎯 Problem Statement

People frequently miss:

* 📚 Assignments
* 💼 Work Deliverables
* 🎤 Interviews
* 🏆 Competitions
* 📅 Meetings
* 💳 Bill Payments
* 🎯 Personal Goals

Most productivity tools only remind users about deadlines.

Deadline Guardian AI goes beyond reminders and actively helps users complete tasks before deadlines are missed.

---

# ✨ Key Features

## 🧩 Task Breakdown Agent

Transforms complex goals into actionable subtasks.

### Example

**Input**

```text
Complete DSA Assignment
```

**AI Output**

```text
1. Solve Array Problems
2. Solve Linked List Problems
3. Debug Solutions
4. Test Edge Cases
5. Submit Assignment
```

---

## ⚡ Priority Intelligence Agent

Analyzes:

* Deadline Urgency
* Task Complexity
* Importance
* Workload

Automatically categorizes tasks into:

🔴 Critical

🟠 High

🟡 Medium

🟢 Low

---

## 📅 Smart Scheduler Agent

Creates personalized schedules based on:

* Available Time
* Existing Commitments
* Task Priority
* Deadlines

Generates optimized execution plans automatically.

---

## 🔄 Recovery Agent

The most innovative component of the platform.

When a user misses a task:

✅ Detects delays

✅ Recalculates priorities

✅ Reschedules work

✅ Creates recovery plans

✅ Updates future schedules

This prevents one missed task from causing multiple missed deadlines.

---

## 🤖 Gemini Productivity Assistant

Powered by Google Gemini.

Capabilities include:

* Study Planning
* Productivity Coaching
* Interview Preparation
* Goal Setting
* Task Recommendations
* Time Management Guidance

---

## 📊 Analytics Dashboard

Track performance through:

* Productivity Score
* Completion Rate
* Focus Hours
* Weekly Progress
* Success Rate
* Missed Task Analysis
* Upcoming Deadlines

---

## 🔔 Smart Notifications

Context-aware AI reminders:

* Deadline Alerts
* Overdue Warnings
* Schedule Adjustments
* Recovery Suggestions
* Priority Updates

---

# 🏗️ System Architecture

```text
                    ┌─────────────────┐
                    │     User        │
                    └────────┬────────┘
                             │
                             ▼
                 ┌──────────────────────┐
                 │   React Frontend     │
                 └────────┬─────────────┘
                          │
                          ▼
                 ┌──────────────────────┐
                 │   Express Backend    │
                 └────────┬─────────────┘
                          │
          ┌───────────────┼────────────────┐
          ▼               ▼                ▼

   Firebase Auth    Firestore DB     Gemini API

          ▼               ▼                ▼

      User Data      Task Storage     AI Agents
```

---

# 🤖 AI Agent Ecosystem

### 🧩 Task Breakdown Agent

Converts goals into structured execution plans.

### ⚡ Priority Agent

Identifies the most important work.

### 📅 Smart Scheduler Agent

Generates personalized schedules.

### 🔄 Recovery Agent

Automatically handles missed tasks.

### 💬 AI Assistant Agent

Provides conversational productivity guidance.

---

# 🛠️ Technology Stack

## Frontend

* React 19
* Vite
* React Router
* Tailwind CSS
* Framer Motion
* Lucide React
* Recharts

## Backend

* Node.js
* Express.js

## Database

* Cloud Firestore

## Authentication

* Firebase Authentication

## Artificial Intelligence

* Google Gemini API

## Deployment

* Vercel
* Render

---

# ☁️ Google Technologies Used

## 🧠 Google Gemini API

Powers:

* Task Breakdown Agent
* Priority Agent
* Smart Scheduler
* Recovery Agent
* AI Productivity Assistant

---

## 🔐 Firebase Authentication

Provides:

* Secure Login
* Signup
* Session Management
* Protected Routes

---

## 📦 Cloud Firestore

Stores:

* Users
* Tasks
* Schedules
* Analytics
* Notifications
* AI Conversations

---

## ⚙️ Firebase Admin SDK

Handles:

* Backend Authentication Verification
* Secure Firestore Access
* Protected APIs

---

# 🚀 Local Setup

## Clone Repository

```bash
git clone <your-repository-url>

cd DeadlineGuardianAI
```

---

## Install Dependencies

### Frontend

```bash
cd frontend

npm install
```

### Backend

```bash
cd ../backend

npm install
```

---

## Environment Configuration

Create environment files:

```bash
copy frontend\.env.example frontend\.env

copy backend\.env.example backend\.env
```

---

## Run Backend

```bash
cd backend

npm run dev
```

Backend:

```text
http://localhost:8080
```

---

## Run Frontend

```bash
cd frontend

npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

# 🔑 Environment Variables

## Frontend

```env
VITE_API_URL=
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

---

## Backend

```env
PORT=
NODE_ENV=
CLIENT_URL=
GEMINI_API_KEY=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

---

# 📚 API Endpoints

## Authentication

```http
GET /api/auth/me
```

---

## Tasks

```http
GET /api/tasks
POST /api/tasks
PATCH /api/tasks/:id
DELETE /api/tasks/:id
```

---

## AI Agents

```http
POST /api/tasks/breakdown
POST /api/schedule
POST /api/schedule/recover
POST /api/chat
```

---

## Analytics

```http
GET /api/analytics
```

---

# 📂 Firestore Collections

```text
users
tasks
schedules
analytics
chatHistory
notifications
```

Detailed schema available in:

```text
backend/FIRESTORE_SCHEMA.md
```

---

# 🎯 Hackathon Impact

Deadline Guardian AI demonstrates how autonomous AI systems can move beyond passive reminders and become active productivity partners.

By combining intelligent planning, scheduling, prioritization, recovery, and conversational assistance, the platform helps users:

✅ Reduce missed deadlines

✅ Improve productivity

✅ Build accountability

✅ Optimize time management

✅ Achieve goals more consistently

---

<div align="center">

### 🌟 Built for the Future of Productivity

**Deadline Guardian AI**
*Your Personal AI Chief of Staff*

</div>
