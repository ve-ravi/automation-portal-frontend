<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Automated Platform Frontend - Project Instructions

## Project Overview
This is a Next.js App Router project serving as a dummy external portal for automation testing.

## Technology Stack
- Next.js 15+ with App Router
- TypeScript
- React 19+
- Client components ("use client")

## Key Requirements
- All pages use client-side routing with useRouter from next/navigation
- Form data is logged to browser console
- Hardcoded credentials for testing: admin / 1234
- Simple, predictable navigation flow for Playwright automation testing

## Project Structure
```
app/
  layout.tsx         - Root layout with basic styling
  page.tsx           - Home page redirecting to login
  login/page.tsx     - Login page with validation
  form/page.tsx      - Form with name and email fields
  success/page.tsx   - Success confirmation page
```

## Development Commands
- dev: Start development server on port 3000
- build: Create production build
- start: Run production server
- lint: Run ESLint checks

## Notes for Contributors
- Keep UI simple with inline styles only
- Maintain predictable navigation for test automation
- Ensure form data is always logged to console
- Do not add complex state management or external dependencies
