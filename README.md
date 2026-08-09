# AI-Prompt2CV Builder

> Transform natural language prompts into professional, ATS-optimized CVs using GPT-4o.

A production-ready CV builder that lets users describe their background in plain English and generates polished, job-ready resumes. Built with FastAPI + Next.js 14.

![Python](https://img.shields.io/badge/Python-3.8+-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Why This Exists

Writing CVs sucks. Most people stare at a blank page, struggle with wording, and end up with something that doesn't pass ATS filters. This tool fixes that:

1. **Describe yourself naturally** → AI generates professional CV content
2. **Paste a job description** → Get a match score and specific improvement suggestions  
3. **Every edit auto-saves** → Full version history, restore anytime

No more "responsible for managing..." bullet points. No more guessing what recruiters want.

---

## Quick Start

```bash
# Clone and setup
git clone https://github.com/TarannumAhmedNowshin/AI-Prompt2CV-Builder.git
cd AI-Prompt2CV-Builder

# Backend (Terminal 1)
pip install -r requirements.txt
python -m backend.main
# → http://localhost:8001  (Swagger UI at /docs when DEBUG=True)

# Frontend (Terminal 2)
cd frontend && npm install && npm run dev
# → http://localhost:3001
```

Or just run `scripts/start_fullstack.bat` on Windows.

### Environment Variables

Create `.env` in the project root:
```env
# Security / JWT
SECRET_KEY=change-me-in-production
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7

# Database — SQLite by default; point at Postgres for production
DATABASE_URL=sqlite:///./cv_builder.db

# CORS — comma-separated; must include the frontend origin
ALLOWED_ORIGINS=http://localhost:3001

# Azure OpenAI (GPT-4o deployment)
AZURE_OPENAI_API_KEY=your-api-key
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_API_VERSION=2024-02-15-preview
AZURE_OPENAI_DEPLOYMENT=gpt-4o
```

---

## Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Next.js 14    │────▶│    FastAPI      │────▶│  Azure OpenAI   │
│   (Frontend)    │     │    (Backend)    │     │    (GPT-4o)     │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │
        │                       ▼
        │               ┌─────────────────┐
        └──────────────▶│    SQLite/      │
                        │   PostgreSQL    │
                        └─────────────────┘
```

**Backend** handles auth, CV CRUD, AI orchestration, and version management.  
**Frontend** is a React SPA with real-time preview, drag-drop editing, and template rendering.

---

## Core Features

### AI Content Generation
```
POST /api/cv/generate-content
Body: { "prompt": "Software engineer with 5 years Python experience..." }
Returns: Structured CV data — summary, experience, education, skills, projects, and research
```

The AI parses natural language and outputs properly formatted, ATS-friendly content. No more manually wordsmithing bullet points.

### Job Match Analysis
```
POST /api/cv/{id}/job-suggestions
Body: { "job_description": "Looking for a senior backend developer..." }
Returns: {
  "match_score": 78,                       // 0–100 fit score
  "summary_suggestions": "...",
  "skills_to_highlight": ["Python", "FastAPI"],
  "skills_to_add": ["Kubernetes", "gRPC"],
  "experience_suggestions": "...",
  "keywords_to_include": ["microservices", "CI/CD"],
  "overall_recommendations": ["..."],
  "strengths": "...",
  "gaps": "..."
}
```

Paste any job posting, get actionable feedback on how to tailor your CV.

### Version History
Every save creates an automatic snapshot. Restore any previous version with one click. Also supports named checkpoints for major milestones.

### Templates
Four typeset templates, all driven by the same data model — switching is instant and lossless:

- **Modern** — editorial single column with warm accent section headings, hairline rules, and skill chips
- **Classic** — centered serif in the Harvard/Stanford tradition, ruled section titles, ATS-friendly
- **Executive** — two-column layout with a charcoal gradient sidebar and clay keyline accents
- **Minimal** — airy, light-weight typography with generous whitespace

The editor renders the chosen template at true A4 width, scaled to fit the preview pane; the same DOM is captured for PDF export.

### Document Import & Auto-Fill
```
POST /api/cv/parse-document        # multipart/form-data — PDF, DOCX, or TXT
```

Drop an existing résumé and the parser extracts, with **no LLM call**:
- **Contact** — name, email, phone, location
- **Skills** — matched against a curated known-skills list and grouped (programming, web, database, cloud, data)
- **Education** — institution, degree, field, dates, GPA
- **Confidence scores** per field so the UI can flag low-certainty extractions

Extraction is pure `pdfplumber` / `PyPDF2` + `python-docx` + regex — fast, deterministic, and offline.

---

## API Reference

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account (201) |
| POST | `/api/auth/login` | JSON login → access + refresh JWT |
| POST | `/api/auth/token` | OAuth2 password-form login |
| POST | `/api/auth/refresh` | Exchange refresh token for a new access token |
| GET | `/api/auth/me` | Current user |
| POST | `/api/auth/logout` | End the client session |

### CV Operations
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cv/` | List all user CVs |
| POST | `/api/cv/` | Create new CV |
| GET | `/api/cv/{id}` | Get CV by ID |
| PUT | `/api/cv/{id}` | Update CV |
| DELETE | `/api/cv/{id}` | Delete CV |
| POST | `/api/cv/generate-content` | AI content generation |
| POST | `/api/cv/parse-document` | Parse uploaded resume (PDF/DOCX/TXT) |
| POST | `/api/cv/{id}/job-suggestions` | Job match analysis |

### Versions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cv/{id}/versions` | List snapshots |
| GET | `/api/cv/{id}/versions/{vid}` | Get a snapshot |
| POST | `/api/cv/{id}/versions` | Create a named snapshot |
| POST | `/api/cv/{id}/versions/{vid}/restore` | Restore (creates a new snapshot) |
| DELETE | `/api/cv/{id}/versions/{vid}` | Delete a snapshot |

Full OpenAPI docs at `http://localhost:8001/docs` (served when `DEBUG=True`)

---

## Project Structure

```
.
├── backend/
│   ├── api/
│   │   ├── auth.py            # Auth endpoints (register/login/token/refresh/me/logout)
│   │   ├── cv.py             # CV CRUD, AI generation, parsing, job-match, versions
│   │   ├── cv_schemas.py     # CV / AI / version / parsing Pydantic models
│   │   └── schemas.py        # Auth Pydantic models
│   ├── models/               # SQLAlchemy tables: user, cv, cv_version
│   ├── services/
│   │   ├── auth_service.py   # bcrypt hashing, user lookup, JWT
│   │   ├── ai_service.py     # Azure OpenAI (GPT-4o) client + prompts
│   │   └── document_parser.py# Résumé parsing (pdfplumber/PyPDF2/python-docx)
│   ├── database/             # SQLAlchemy base/session + Pydantic settings (.env)
│   └── main.py               # FastAPI app, CORS, routers, error handling
│
├── frontend/src/
│   ├── app/                  # Landing, login, register, dashboard, cv/new, cv/[id]
│   ├── components/
│   │   ├── cv/
│   │   │   ├── CVEditor.tsx           # Section-based editor
│   │   │   ├── {Modern,Classic,Executive,Minimal}Template.tsx
│   │   │   ├── TemplateSelector.tsx   # Template picker
│   │   │   ├── CVPreviewFrame.tsx     # A4 fit-to-width live preview
│   │   │   ├── JobSuggestions.tsx     # Job-match panel
│   │   │   ├── VersionHistory.tsx     # Snapshots + restore
│   │   │   ├── DocumentDropzone.tsx   # Résumé upload
│   │   │   └── ParsedDataPreview.tsx  # Extracted-data preview
│   │   ├── ui/               # Button, Card, Input
│   │   └── layout/           # App masthead + footer
│   ├── contexts/AuthContext.tsx   # JWT state, auto-refresh
│   └── lib/
│       ├── api-client.ts     # Axios instance + interceptors
│       ├── auth-service.ts   # Login / register / logout
│       ├── ai-content-mapper.ts  # AI response → editor model
│       └── pdf-export.ts     # jsPDF + html2canvas export
│
├── docs/       # Guides, roadmap, implementation notes
├── scripts/    # Startup helpers (start_backend.py, *.bat) + check_db.py
├── tests/      # test_auth.py (API integration)
└── requirements.txt
```

---

## Tech Decisions

| Choice | Why |
|--------|-----|
| **FastAPI** | Async, auto-docs, Pydantic validation. Best Python web framework for APIs. |
| **Next.js 14 App Router** | Server components, better SEO potential, clean routing. |
| **SQLite default** | Zero config for dev. Swap to Postgres via env var for prod. |
| **JWT with refresh** | Stateless auth. 30min access, 7 day refresh. Standard pattern. |
| **Azure OpenAI** | Enterprise-grade, better rate limits than consumer API. |
| **jsPDF + html2canvas** | Client-side, pixel-accurate PDF export from the rendered template. |
| **Tailwind CSS** | Utility-first styling over a small, themeable design-token layer. |

---

## Development Status

| Phase | Status |
|-------|--------|
| Authentication | ✅ Done |
| CV CRUD | ✅ Done |
| AI Generation | ✅ Done |
| Templates | ✅ Done |
| FlowCV-style Editor | ✅ Done |
| Job Matching | ✅ Done |
| Version History | ✅ Done |
| Document Import | ✅ Done |
| PDF Export (client-side) | ✅ Done |
| Public Sharing | 📋 Planned |

---

## Running Tests

```bash
# Auth flow integration test
python tests/test_auth.py

# Manual API testing
# Visit http://localhost:8001/docs (Swagger UI)
```

---

## Known Limitations

- No email verification (auth is email + password only)
- Single-user editing (no real-time collaboration)
- Templates are code-defined, not user-customizable
- Rate-limiting is scaffolded (SlowAPI) but not yet enforced per route

---

## License

MIT © Tarannum Ahmed Nowshin — see [LICENSE](LICENSE).

---

## Contributing

Check [PROGRESS.md](docs/PROGRESS.md) for the roadmap. PRs welcome — public sharing, richer templates, and Postgres deployment are good next steps.

