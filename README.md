# Automated Platform Frontend

A simple Next.js (App Router) project that acts as a dummy external portal for automation testing with Playwright.

## Project Structure

```
app/
  layout.tsx          # Root layout
  page.tsx            # Home page (redirects to login)
  login/page.tsx      # Login page
  form/page.tsx       # Form page
  success/page.tsx    # Success page
```

## Features

### Login Page (`/login`)
- Username and password form fields
- Hardcoded credentials: `admin` / `1234`
- On successful login: redirects to `/form`
- On failed login: displays error message
- Demo credentials hint displayed

### Form Page (`/form`)
- Name and email form fields
- Form data logged to browser console on submit
- Redirects to `/success` page after submission

### Success Page (`/success`)
- Displays success message: "Form submitted successfully"
- Confirmation message with green styling

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

The application will automatically redirect to the login page.

## Testing Flow

1. Navigate to http://localhost:3000 (auto-redirects to `/login`)
2. Enter credentials:
   - Username: `admin`
   - Password: `1234`
3. Click "Login" to proceed to `/form`
4. Fill in Name and Email fields
5. Click "Submit" to see the success page at `/success`

## Available Scripts

- `npm run dev` - Start development server (PORT 3000)
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Technical Details

- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript
- **Components**: Client components using "use client" directive
- **Navigation**: useRouter from next/navigation
- **Styling**: Inline styles (simple CSS)

## Notes for Automation Testing

- All page routes are predictable and consistent
- Form inputs have clear IDs for easy selector targeting
- Console logging of form data for verification
- Simple, synchronous navigation flows
- No complex state management or API calls
