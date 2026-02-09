# Quick Notes Backend API

A secure, lightweight backend API for managing personal notes with authentication, authorization, and rate limiting.

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file in the root directory (copy from `.env.example`):

```bash
cp .env.example .env
```

**Available Environment Variables:**

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment mode | `development` |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window in milliseconds | `60000` (1 minute) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window per user | `10` |

**Example `.env` file:**
```env
PORT=3000
NODE_ENV=development
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=10
```

### Run Development Server

```bash
npm run dev
```

Server will start on `http://localhost:3000`

### Build & Run Production

```bash
npm run build
npm start
```

---

## 📋 API Endpoints

### 1. Mock Login (Get Auth Token)

**POST** `/auth/mock-login`

```bash
curl -X POST http://localhost:3000/auth/mock-login \
  -H "Content-Type: application/json" \
  -d '{"userId": "alice"}'
```

**Response:**
```json
{
  "token": "550e8400-e29b-41d4-a716-446655440000"
}
```

---

### 2. Create Note

**POST** `/notes`

```bash
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{"title": "Shopping list", "body": "Milk, eggs"}'
```

**Response (201):**
```json
{
  "id": "note_123",
  "userId": "alice",
  "title": "Shopping list",
  "body": "Milk, eggs",
  "createdAt": "2026-02-09T10:00:00.000Z"
}
```

**Rate Limit:** Configurable via environment variables (default: 10 requests per minute per user)

---

### 3. Get All Notes (Current User)

**GET** `/notes`

```bash
curl -X GET http://localhost:3000/notes \
  -H "Authorization: Bearer <your-token>"
```

**Response (200):**
```json
[
  {
    "id": "note_123",
    "userId": "alice",
    "title": "Shopping list",
    "body": "Milk, eggs",
    "createdAt": "2026-02-09T10:00:00.000Z"
  }
]
```

---

### 4. Update Note

**PATCH** `/notes/:id`

```bash
curl -X PATCH http://localhost:3000/notes/note_123 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-token>" \
  -d '{"title": "Updated title", "body": "Updated body"}'
```

**Response (200):**
```json
{
  "id": "note_123",
  "userId": "alice",
  "title": "Updated title",
  "body": "Updated body",
  "createdAt": "2026-02-09T10:00:00.000Z",
  "updatedAt": "2026-02-09T10:05:00.000Z"
}
```

---

### 5. Delete Note

**DELETE** `/notes/:id`

```bash
curl -X DELETE http://localhost:3000/notes/note_123 \
  -H "Authorization: Bearer <your-token>"
```

**Response:** `204 No Content`

---

## 🔒 Authentication & Authorization

- All `/notes` endpoints require: `Authorization: Bearer <token>`
- **401 Unauthorized:** Missing or invalid token
- **403 Forbidden:** Valid token but accessing another user's note
- **404 Not Found:** Note doesn't exist

---

## ✨ Extra Features Implemented

1. **Configurable Rate Limiting:** POST `/notes` rate limiting is fully configurable via environment variables
   - `RATE_LIMIT_WINDOW_MS`: Set the time window in milliseconds
   - `RATE_LIMIT_MAX_REQUESTS`: Set maximum requests allowed per window
   - Default: 10 requests per minute per user
   - Returns 429 status with retry message when exceeded

---

## 📁 Project Structure

```
quick-notes-backend/
├── src/
│   ├── controllers/          # Request handlers
│   │   ├── auth.controller.ts
│   │   └── notes.controller.ts
│   ├── middleware/           # Auth, rate limiting, errors
│   │   ├── auth.ts
│   │   ├── rateLimiter.ts
│   │   └── errorHandler.ts
│   ├── models/              # Data structures & in-memory store
│   │   ├── types.ts
│   │   └── store.ts
│   ├── routes/              # API route definitions
│   │   ├── auth.routes.ts
│   │   └── notes.routes.ts
│   ├── utils/               # Validators
│   │   └── validators.ts
│   ├── app.ts               # Express app setup
│   └── server.ts            # Entry point
├── dist/                    # Compiled output
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🧪 Testing Examples

### Full Workflow Test

```bash
# 1. Login as alice
TOKEN=$(curl -s -X POST http://localhost:3000/auth/mock-login \
  -H "Content-Type: application/json" \
  -d '{"userId": "alice"}' | jq -r .token)

# 2. Create note
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title": "My first note", "body": "Hello world"}'

# 3. List notes
curl -X GET http://localhost:3000/notes \
  -H "Authorization: Bearer $TOKEN"

# 4. Update note (replace note_xxx with actual ID)
curl -X PATCH http://localhost:3000/notes/note_xxx \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title": "Updated note"}'

# 5. Delete note
curl -X DELETE http://localhost:3000/notes/note_xxx \
  -H "Authorization: Bearer $TOKEN"
```

---

## ⚙️ Technical Details

- **Stack:** Node.js, TypeScript, Express
- **Storage:** In-memory (Map-based)
- **Auth:** Token-based (UUID)
- **Validation:** Custom validators
- **Rate Limiting:** express-rate-limit (configurable per user)

---

## 🔮 Future Improvements

With more time, I would add:

1. **Database:** Migrate to PostgreSQL/MongoDB for persistence
2. **JWT:** Replace UUID tokens with signed JWT for stateless auth
3. **Password Auth:** Add proper user registration and password hashing
4. **Testing:** Add automated tests (Jest/Supertest)
5. **Pagination:** Add pagination to GET /notes for large datasets
6. **Search:** Full-text search on note title/body
7. **Logging:** Structured logging with Winston/Pino
8. **Docker:** Containerization for easy deployment
9. **API Docs:** Swagger/OpenAPI documentation

---

## 📝 Notes

- Assignment completed in ~2.5 hours
- Clean architecture with separation of concerns
- Production-ready error handling and validation
- Scalable structure, easy to extend
