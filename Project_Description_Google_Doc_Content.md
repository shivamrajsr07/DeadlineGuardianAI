# Deadline Guardian AI

Project Description for Hackathon Submission

## Problem Statement Selected

Students, professionals, and teams often miss important deadlines because their tasks are scattered, poorly prioritized, and not actively adjusted when plans change.

Traditional todo apps depend on users to manually break down work, estimate effort, plan schedules, and recover after missed tasks. The selected problem is to build an AI-powered productivity companion that proactively helps users complete tasks before deadlines are missed.

## Solution Overview

Deadline Guardian AI is an AI-powered productivity web application that behaves like an autonomous AI Chief of Staff. It monitors deadlines, analyzes workload, breaks large tasks into actionable subtasks, recommends priorities, creates daily schedules, and helps users recover when work is missed.

The system combines a premium React dashboard with an Express backend, Firebase Authentication, Firestore persistence, and Google Gemini-powered agents. The result is not just a task tracker, but a deadline management system that continuously supports planning, execution, and recovery.

## Key Features

Task Breakdown Agent: Converts vague tasks such as “Finish DSA assignment” into ordered subtasks with estimated effort and suggested execution flow.

Priority Agent: Analyzes deadline, importance, and workload to classify tasks as Critical, High, Medium, or Low.

Smart Scheduler: Uses the user calendar, task list, and available hours to generate a practical daily schedule.

Recovery Agent: Detects missed or overdue tasks, automatically proposes rescheduling, reprioritizes active work, and updates the productivity plan.

AI Assistant: Provides Gemini-powered productivity coaching, study plans, task recommendations, and deadline management support through a chat interface.

Dashboard and Analytics: Shows productivity score, tasks due today, upcoming deadlines, focus hours, completion rate, weekly activity, missed tasks, and success rate.

Calendar and Task Management: Supports task creation, editing, deletion, completion tracking, priority badges, due dates, progress, notes, calendar overlays, and drag-and-drop scheduling.

Notifications and Settings: Includes upcoming deadline alerts, overdue alerts, AI-generated reminders, smart scheduling reminders, theme preferences, and profile management.

## Technologies Used

Frontend: React 19, Vite, React Router, Tailwind CSS, Framer Motion, Lucide React, and Recharts.

Backend: Node.js and Express.js with a clean route, controller, service, middleware, and validation structure.

Database: Cloud Firestore collections for users, tasks, schedules, analytics, chatHistory, and notifications.

Authentication: Firebase Authentication with protected routes and user profile support.

AI: Google Gemini API for task breakdown, priority analysis, smart scheduling, recovery planning, and assistant chat.

Deployment Targets: Vercel for the frontend and Render for the backend.

## Google Technologies Utilized

Google Gemini API: Powers the AI assistant and specialized agents, including Task Breakdown Agent, Priority Agent, Smart Scheduler, and Recovery Agent.

Firebase Authentication: Provides secure email signup, login, logout, protected routes, and user identity management.

Cloud Firestore: Stores user tasks, schedules, analytics, chat history, notifications, and profile-related data.

Firebase Admin SDK: Enables backend authentication verification and secure server-side Firestore access.
