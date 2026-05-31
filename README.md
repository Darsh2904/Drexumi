# DREXUMI — MERN Stack

Same HTML/CSS/JS frontend + Express + MongoDB backend.

## Setup

```bash
# 1. Install
cd server && npm install

# 2. Configure
cp .env.example .env
# Edit .env → add MongoDB URI + Gmail SMTP

# 3. Run
npm run dev         # development (nodemon)
npm start           # production
```

Open → http://localhost:5000

## Structure

```
drexumi/
├── client/
│   └── index.html        ← Full site (exact HTML/CSS/JS)
└── server/
    ├── index.js           ← Express server
    ├── .env.example
    ├── models/Contact.js  ← MongoDB schema
    ├── routes/contact.js  ← POST /api/contact
    └── controllers/contactController.js
```

## API

**POST /api/contact**
```json
{ "name": "Arjun", "email": "a@b.com", "service": "Web Dev", "message": "Hi!" }
```
→ Saves to MongoDB + sends email notification
