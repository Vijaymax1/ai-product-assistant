# 🤖 AI Product Assistant

An AI-powered e-commerce customer support assistant built with Django REST Framework, React, and local LLM integration via Ollama.

## Features

- 🛍️ **Product Catalog** — Browse laptops, smartphones, accessories with search & filters
- 🤖 **AI Chat Assistant** — Conversational recommendations powered by Ollama (qwen2.5-coder)
- 💬 **Conversation History** — Persistent chat sessions stored in database
- 🔍 **Smart Search** — Search by name, brand, or description
- 📦 **Category Filtering** — Filter by product category and price range
- 🎛️ **Admin Panel** — Django admin for product management

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router, Axios |
| Backend | Django 4.2, Django REST Framework |
| Database | PostgreSQL (SQLite for dev) |
| AI | Ollama + qwen2.5-coder:14b (local LLM) |
| Deployment | Docker + Docker Compose |

## Architecture

```
User → React Frontend → Django REST API → PostgreSQL
                              ↓
                        Ollama (local AI)
                        qwen2.5-coder:14b
```

---

## Quick Start (Local Dev — No Docker)

### 1. Clone and set up backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Copy env file
cp ../.env.example .env
# Leave DB_NAME blank to use SQLite (easiest for dev)

python manage.py migrate
python manage.py seed_data       # loads sample products
python manage.py createsuperuser # optional: admin access
python manage.py runserver
```

Backend runs at: http://localhost:8000

### 2. Set up frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at: http://localhost:3000

### 3. Connect Ollama (for full AI responses)

Make sure Ollama is running:

```bash
ollama serve
# In another terminal:
ollama run qwen2.5-coder:14b
```

> **Note:** If Ollama is not running, the app falls back to rule-based responses automatically.

---

## Docker Setup (Full Stack)

```bash
cp .env.example .env
docker-compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| Django Admin | http://localhost:8000/admin |

Then seed data:
```bash
docker-compose exec backend python manage.py seed_data
```

---

## API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products/` | List all products |
| GET | `/api/products/{id}/` | Product detail |
| GET | `/api/products/featured/` | Top-rated products |
| GET | `/api/products/?search=laptop` | Search products |
| GET | `/api/products/?category=laptops` | Filter by category |
| GET | `/api/products/categories/` | List categories |

### Chat
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat/` | Send message, get AI response |
| GET | `/api/chat/history/{session_id}/` | Get conversation history |
| DELETE | `/api/chat/history/{session_id}/clear/` | Clear conversation |

### Example Chat Request

```json
POST /api/chat/
{
  "message": "Suggest a laptop under 50000 rupees",
  "session_id": "optional-uuid-for-history"
}
```

Response:
```json
{
  "session_id": "abc-123",
  "message": "Based on your budget of ₹50,000, here are the best options..."
}
```

---

## Project Structure

```
ai-product-assistant/
├── backend/
│   ├── core/               # Django settings, URLs
│   ├── products/           # Product models, APIs, seed data
│   │   └── management/commands/seed_data.py
│   ├── chat/               # Chat models, AI service, APIs
│   │   └── ai_service.py   # Ollama integration + fallback
│   ├── requirements.txt
│   └── manage.py
├── frontend/
│   ├── src/
│   │   ├── components/     # Navbar, ProductCard
│   │   ├── pages/          # Home, Products, ProductDetail, Chat
│   │   └── services/api.js # All API calls
│   └── package.json
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## Resume Description

> Built an AI-powered e-commerce customer support assistant using Django REST Framework, React, PostgreSQL, and local LLM integration (Ollama + qwen2.5-coder). Implemented RESTful product APIs with search and filtering, conversational AI with session-based history, and a responsive React frontend with real-time chat. Deployed using Docker Compose with PostgreSQL.
