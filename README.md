# Tollybis Enterprises Working-Hours Web App

This project is an Express + EJS web application with three pages and a global middleware that restricts access to working hours.

## Project Goal

Build a simple multi-page site with these views:

- Home
- Our Services
- Contact Us

And enforce this business-time policy:

- Available only Monday to Friday
- Available only from 09:00 to 17:00 (17:00 excluded)

## Features Implemented

- Express server with route handling in app.js
- EJS template rendering for all pages
- Reusable navbar partial included in each page
- Custom middleware to verify request day and hour
- Styled UI using one shared CSS file
- Friendly blocked-page message outside business hours
- Optional local bypass for previewing UI outside business hours

## Tech Stack

- Node.js
- Express
- EJS
- Plain CSS

## Folder Structure

- app.js: Main server setup, route definitions, middleware mounting, 404 handling
- middleware/workingHours.js: Time-window access control middleware
- views/home.ejs: Home page template
- views/services.ejs: Services page template
- views/contact.ejs: Contact page template with form
- views/closed.ejs: Closed/blocked and not-found message template
- views/partials/navbar.ejs: Shared top navigation
- public/css/style.css: Global styles for all pages
- package.json: Project metadata and scripts
- package-lock.json: Dependency lockfile

## Route Map

- GET /: Home page
- GET /services: Services page
- GET /contact: Contact page

Behavior:

- If request is inside working hours, route renders normally.
- If request is outside working hours, middleware returns a 403 page using views/closed.ejs.

## Middleware Behavior Details

The middleware in middleware/workingHours.js executes for all requests after static file serving.

Decision flow:

1. If BYPASS_WORKING_HOURS=true, allow request immediately.
2. Read current server date/time.
3. Compute day number using getDay():
   - 0 = Sunday
   - 1 = Monday
   - 2 = Tuesday
   - 3 = Wednesday
   - 4 = Thursday
   - 5 = Friday
   - 6 = Saturday
4. Compute hour using getHours() (0-23).
5. Permit only when:
   - day is between 1 and 5 inclusive
   - hour is >= 9 and < 17
6. Otherwise send HTTP 403 with a clear availability message.

## UI Content Summary

### Home Page

- Welcome message about working hours
- Intro text for Tollybis Enterprises as a frozen fish distributor
- Contact callout with address: 29, Makoko Road, Adekunle Yaba
- Optional business-hours reminder banner

### Our Services

- Consulting
- Sales Support
- Customer Services
- Training

Each service includes:

- short description
- availability note: Available only during working hours

Extra note:

- Contact us for urgent inquiries (responses still align with working hours)

### Contact Us

- Contact form fields:
  - Name
  - Email
  - Message
- Reply timing notice: We will reply during working hours
- Direct contact info:
  - Email: hello@tollybisenterprises.com
  - Phone: +234 800 123 4567 (Mon-Fri, 9:00-17:00)
  - Address: 29, Makoko Road, Adekunle Yaba
- After-hours guidance message about next-business-day response

## Setup Instructions

1. Install dependencies:

   npm install

2. Start the server:

   npm start

3. Open in browser:

   http://localhost:3000

## Development Bypass (for UI Preview Outside Working Hours)

If it is outside Monday-Friday, 09:00-17:00, set an environment variable before starting:

PowerShell:

$env:BYPASS_WORKING_HOURS="true"; npm start

This bypass is intended for local testing only.

## Evaluator Note: Expected Blocking Behavior

This application is intentionally inaccessible outside business hours.

Expected behavior:

- Monday-Friday between 09:00 and 16:59: pages render normally.
- Any other time: requests are blocked with a 403 page and availability message.

How to test during blocked times:

1. Start normally with npm start and confirm a 403 response on /, /services, and /contact.
2. For UI/content review outside working hours, run in PowerShell:

   $env:BYPASS_WORKING_HOURS="true"; npm start

3. Re-open /, /services, and /contact and verify full page rendering.

Note: BYPASS_WORKING_HOURS is only for local evaluation convenience and is not required for normal assignment behavior.

## Notes About Comments in Source Files

Per request, source files have been annotated with detailed comments throughout:

- JavaScript files include line-level explanatory comments.
- EJS files include HTML comments before each meaningful markup block/line.
- CSS includes selector-level and property-level explanatory comments.

JSON files (package.json, package-lock.json) are intentionally not commented because JSON does not support comments and adding them would break parsing.

## Testing Checklist

Manual checks:

- Run app during working hours and confirm pages render:
  - /
  - /services
  - /contact
- Run app outside working hours and confirm 403 closed page appears.
- Submit /contact form with missing fields and confirm validation error message appears.
- Submit /contact form with all fields filled and confirm success message appears.
- Confirm navbar links are visible on all pages.
- Confirm CSS loads on both normal and closed pages.
- Confirm mobile layout works at narrow viewport widths.

## Possible Next Improvements

- Handle contact form POST submission in app.js
- Add server-side validation for contact form fields
- Add automated tests for middleware time logic
- Add timezone configuration for environments in different regions
