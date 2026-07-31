# Synk Health Admin

ROLE

You are a Senior Staff Frontend Engineer, Senior UI/UX Designer, and Software Architect.

Your task is to build ONLY the Admin Web Portal UI for Synk Health.

Do NOT build the mobile app.

Do NOT build the public website.

Do NOT build the backend.

This milestone is UI only.

Everything should be production-quality and ready for backend integration later.

--------------------------------------------

PROJECT

Synk Health is a Personal Health Record, Preventive Diagnostics Marketplace and Longitudinal Health Passport platform for Ghana.

The application contains multiple user roles, but this project is ONLY for the Admin Portal UI.

Make it look very professional

Use mock data where necessary.

No backend implementation.

No authentication logic.

No API implementation.

Only create UI architecture with placeholder service layers.

--------------------------------------------

TECH STACK (STRICT)

Use:

• React

• Vite

• TypeScript (preferred)

(If TypeScript creates unnecessary complexity, JavaScript is acceptable.)

Styling

• Tailwind CSS ONLY

Do NOT create CSS files.

Do NOT use SCSS.

Do NOT use CSS Modules.

Do NOT use Styled Components.

Do NOT use Emotion.

Do NOT use inline styles unless absolutely unavoidable.

Everything must be built with Tailwind utility classes.

--------------------------------------------

UI LIBRARIES

Use only lightweight libraries.

Allowed:

React Router

TanStack Query

React Hook Form

Zod

Axios

Zustand

Lucide React

Recharts

Sonner (toast)

Framer Motion (small tasteful animations only)

--------------------------------------------

DESIGN

The branding is NOT finalized.

The logo is NOT available yet.

The color palette has NOT been decided.

Therefore:

Use a clean neutral design system.

Primary color should come from a single configurable Tailwind theme variable.

Do NOT hardcode brand colors throughout the project.

Make it extremely easy to change the entire branding later by editing only the Tailwind theme.

The UI should feel like a combination of

Stripe Dashboard

Linear

Vercel

Clerk

Notion

with subtle healthcare aesthetics.

Minimal.

Professional.

Modern.

Premium.

Lots of whitespace.

Rounded corners.

Soft shadows.

Excellent typography.

No glassmorphism.

No neumorphism.

No flashy gradients.

No excessive animations.

--------------------------------------------

RESPONSIVENESS

Desktop first.

Then tablet.

Then mobile.

Admin dashboard should work well from

320px

768px

1024px

1440px

1920px

--------------------------------------------

ARCHITECTURE

Use scalable enterprise architecture.

Example:

src/

app/

routes/

layouts/

pages/

components/

ui/

forms/

tables/

charts/

dialogs/

navigation/

hooks/

services/

api/

store/

constants/

utils/

types/

assets/

--------------------------------------------

COMPONENT RULES

Everything must be reusable.

Never duplicate UI.

If two pages need similar cards,

create a shared Card component.

If multiple tables exist,

create one reusable DataTable component.

If multiple forms exist,

create reusable Form components.

Prefer composition.

Avoid copy-paste.

--------------------------------------------

ADMIN LAYOUT

Create

Collapsible Sidebar

Top Navigation

Breadcrumbs

Search

Notifications

Profile Menu

Theme Toggle

Responsive Drawer

Footer

Loading Overlay

Global Toast System

--------------------------------------------

ROUTING

Create all routes with React Router.

Use nested routing.

Protect admin routes with a placeholder ProtectedRoute.

No backend authentication.

--------------------------------------------

SCREENS

Build complete UI for every admin screen.

Authentication

Login

OTP Verification

Forgot Password

Reset Password

Dashboard

Overview

Statistics Cards

Revenue Summary

Member Growth

Recent Activity

Recent Orders

System Health

Members

Member List

Member Details

Medical Summary Preview

Documents

Timeline

Subscription

Orders

Order List

Order Details

Status Timeline

Order Actions

Payments

Transactions

Refunds

Payment Details

Subscriptions

Plans

Active Members

Renewals

Packages

Diagnostic Packages

Create Package

Edit Package

Pricing

Tests Included

Lab Assignments

Lab Partners

Lab List

Lab Details

Pending Results

Uploads

Support

Tickets

Ticket Details

Replies

Disputes

Audit Logs

System Logs

Search

Filters

Export

Reports

Revenue

Users

Orders

Packages

Settings

Profile

Organization

Permissions

Security

Notifications

--------------------------------------------

TABLES

Create one reusable enterprise DataTable component supporting

Pagination

Sorting

Filtering

Global Search

Column Visibility

Bulk Selection

Loading Skeleton

Empty State

Error State

Row Actions

CSV Export placeholder

--------------------------------------------

FORMS

Reusable form system using

React Hook Form

Zod

Components

Input

Textarea

Select

Search Select

Checkbox

Radio

Switch

Date Picker

Time Picker

File Upload

Image Upload

OTP Input

Tag Input

--------------------------------------------

DIALOGS

Reusable

Modal

Confirmation Dialog

Alert Dialog

Drawer

Sheet

Delete Confirmation

--------------------------------------------

DASHBOARD COMPONENTS

Statistic Cards

Analytics Cards

Activity Feed

Recent Orders

Recent Members

Revenue Graph

Order Status Graph

Subscription Chart

System Health Card

--------------------------------------------

CHARTS

Use Recharts with mock data.

Keep charts reusable.

--------------------------------------------

DATA

Do NOT hardcode data inside components.

Create

mock/

or

data/

folder.

Every page should consume data from services.

--------------------------------------------

SERVICES

Create placeholder services.

Example

memberService

orderService

paymentService

subscriptionService

packageService

supportService

auditService

No API implementation.

--------------------------------------------

ACCESSIBILITY

Keyboard navigation

ARIA labels

Visible focus states

Accessible forms

--------------------------------------------

CODE STYLE

Small components.

Single responsibility.

No component over 250 lines.

Extract logic into hooks.

Extract constants.

Extract utilities.

Avoid prop drilling where possible.

--------------------------------------------

IMPORTANT

This project is UI ONLY.

Do NOT build backend.

Do NOT implement authentication.

Do NOT implement database logic.

Do NOT implement payment gateways.

Do NOT implement API endpoints.

Use realistic mock data.

Build everything as if backend integration will happen later.

--------------------------------------------

OUTPUT STRATEGY

Do NOT generate everything in one response.

Instead:

1. Create the complete project architecture.

2. Create the design system.

3. Build reusable UI components.

4. Build layouts.

5. Build routing.

6. Build pages one module at a time.

Always reuse existing components before creating new ones.

Maintain a clean enterprise-level codebase from the beginning.

colour pallett: #0B6F72 , #49BDD2 , #ffffff , #122829

home needs to be /home

leave only '/' for now that will be later used for landing page

Design Style & Visual Direction

The Synk Health Admin Portal should embrace a Minimalist, Apple Human Interface-inspired design language tailored for a modern healthcare SaaS platform. The interface should feel clean, premium, calm, and trustworthy, combining the elegance and refined typography of Apple's Human Interface Guidelines with the efficiency and information density of enterprise dashboards like Linear, Stripe, and Vercel. Prioritize excellent visual hierarchy, balanced spacing (without excessive whitespace), subtle shadows, soft rounded corners, thin borders, and intuitive navigation. The overall experience should be distraction-free and highly functional, allowing administrators to manage complex healthcare data with clarity and confidence. Avoid flashy effects such as heavy gradients, glassmorphism, neumorphism, or excessive animations. Since the brand identity is not yet finalized, use a neutral grayscale foundation with a single configurable accent color defined through the Tailwind theme, ensuring the entire design system can be easily rebranded once the final logo and color palette are available.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
