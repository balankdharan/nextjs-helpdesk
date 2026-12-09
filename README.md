# Helpdesk (Next.js)

A small helpdesk app built with Next.js 14 (App Router). You can see the open support tickets, open one to read the details, and raise a new ticket with a priority. The tickets come from a JSON REST API served by `json-server`, so there's no database to set up.

## Screenshots

| Dashboard | Tickets |
|:---:|:---:|
| <img src="image1.png" width="420" alt="Dashboard with a welcome message and company updates"> | <img src="image2.png" width="420" alt="List of open tickets with low, medium and high priority labels"> |

| Ticket details | New ticket |
|:---:|:---:|
| <img src="image3.png" width="420" alt="A single ticket with its description, author and priority"> | <img src="image4.png" width="420" alt="Form with title, body, email and priority"> |

## Features

- Ticket list loaded with TanStack Query, with a loading state and a clear error if the API is down
- Ticket details rendered on the server for each ticket, with a "not found" page for missing ones
- Form to raise a ticket (title, description, your email and priority) that updates the list straight away
- Colour-coded priority labels
- Works on phones as well as desktop

## Tech

Next.js 14 (App Router), React 18, TanStack Query, Tailwind CSS, json-server

## Option 1: Run locally

You need Node.js 18.17 or newer.

```bash
git clone https://github.com/balankdharan/nextjs-helpdesk.git
cd nextjs-helpdesk
npm install
npm run dev:all
```

`dev:all` starts both parts together:

- the app on [http://localhost:3000](http://localhost:3000)
- the tickets API on [http://localhost:4000/tickets](http://localhost:4000/tickets)

You can also start them separately with `npm run server` (API) and `npm run dev` (app) in two terminals.

The tickets are stored in `_data/db.json`, and tickets you add are written to that file. If the API runs somewhere else, set `NEXT_PUBLIC_API_URL` in a `.env.local` file.

## Option 2: Run with Docker

```bash
docker compose up --build
```

- App: [http://localhost:3000](http://localhost:3000)
- API: [http://localhost:4000/tickets](http://localhost:4000/tickets)

Tickets you add are kept in a Docker volume between restarts. Stop it with `docker compose down` (add `-v` to go back to the sample tickets).

## API

json-server gives a full REST API for `_data/db.json`:

| Method | Path | What it does |
|---|---|---|
| GET | `/tickets` | All tickets |
| GET | `/tickets/:id` | One ticket |
| POST | `/tickets` | Add a ticket (`title`, `body`, `priority`, `user_email`) |

## Project structure

```
app/
  page.jsx                 Dashboard
  tickets/page.jsx         Ticket list page
  tickets/TicketList.jsx   Loads and shows the tickets
  tickets/[id]/page.jsx    Ticket details (server-rendered)
  tickets/create/          New ticket form
  components/Navbar.jsx
utils/api.js               Where the app finds the API
_data/db.json              Sample tickets
```
