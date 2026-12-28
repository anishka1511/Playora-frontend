# Playora frontend

This is the Vue app for Playora. Players can find venues, book a slot, create or join matches. Venue owners can add venues, spaces, photos and accept booking requests.

Backend should be running on http://localhost:8080 before you start this.

## What you need

- Node.js
- npm
- backend running

## Setup

cd frontend
npm install

Create a `.env` file in the frontend folder:

VITE_API_BASE_URL=http://localhost:8080

Then start it:

npm run dev

App opens on http://localhost:5173

Login and signup are on `/login` and `/signup`. After login, player goes to `/player/dashboard` and venue owner goes to `/venue-owner/dashboard`.

Token is stored in localStorage. Axios sends it as Bearer token on every request.

## Pages

Player:
- Home - list of venues
- Venue details - spaces, hours, book or create match
- Matches - open matches, join
- My activity - your bookings and hosted matches
- Profile

Venue owner:
- Home - dashboard counts
- My Venues - add venue, spaces, photos, hours
- Booking requests - accept or reject
- Profile

## Build

npm run build

## Notes

- CORS on backend only allows http://localhost:5173, so keep this port.
- If APIs fail with 401, login again. Token might be missing or expired.
- If a new backend API is not working, restart the backend first.