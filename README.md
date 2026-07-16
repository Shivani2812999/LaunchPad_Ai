# 🚀 LaunchPad AI Pro

## AI-Powered Resume Reviewer SaaS Platform

LaunchPad AI Pro is an AI-powered SaaS platform that helps job seekers improve their resumes by analyzing them against job descriptions and providing actionable feedback.

The platform provides an end-to-end SaaS experience where users can:

* Discover the product through a landing page
* Create an account
* Upload their resume and job description
* Receive AI-generated resume analysis
* Save review history
* Upgrade to Pro subscription through Stripe
* Unlock premium features

Built as part of the **"Zero to Subscriber — Full-Stack SaaS in a Day" AI Hackathon Challenge**, LaunchPad AI Pro demonstrates a complete AI SaaS product workflow.

---

# 🎯 Problem Statement

Many candidates apply for jobs without knowing whether their resume matches the job requirements.

Common problems:

* Poor ATS compatibility
* Missing keywords
* Weak project descriptions
* Lack of role-specific optimization
* No personalized feedback

---

# 💡 Solution

LaunchPad AI Pro acts as an AI career assistant that evaluates resumes and provides:

* Resume score
* ATS compatibility analysis
* Strength identification
* Missing skill recommendations
* Improvement suggestions
* Job-description alignment feedback

---

# ✨ Features

## 🌐 Marketing Landing Page

A complete SaaS landing experience:

✅ Hero section
✅ Product benefits
✅ Feature highlights
✅ Pricing plans
✅ Signup CTA
✅ Upgrade flow

---

# 🔐 Authentication

Users can:

✅ Create an account
✅ Login securely
✅ Maintain sessions
✅ Access personal resume history

Each user's reviews are isolated and stored separately.

---

# 🤖 AI Resume Review Engine

The core product analyzes real resume data.

### Input:

* Resume document
* Target job description

### Processing:

```
Resume Upload
       |
       ↓
Document Extraction
       |
       ↓
AI Analysis Pipeline
       |
       ↓
Resume Scoring
       |
       ↓
Improvement Suggestions
       |
       ↓
Saved User History
```

### Output:

* Overall resume score
* ATS evaluation
* Strengths
* Weaknesses
* Missing keywords
* Improvement recommendations

---

# 💳 Subscription & Payments

LaunchPad AI Pro uses Stripe Test Mode for SaaS subscriptions.

## Plans

## 🆓 Starter Plan

Features:

* Limited resume reviews
* Basic AI feedback
* Review history

---

## 🚀 Pro Plan

Features:

* Unlimited resume reviews
* Advanced AI suggestions
* Premium analysis features

---

# Stripe Payment Flow

```
User selects Pro Plan

        ↓

Stripe Checkout

        ↓

Payment Completed

        ↓

checkout.session.completed webhook

        ↓

Backend verifies payment

        ↓

Database updates user plan

        ↓

Premium features unlocked
```

---

# 📊 Account Dashboard

Users can view:

* Current subscription plan
* Remaining reviews
* Previous resume analyses
* Upgrade option

---

# 🏗️ System Architecture

```
                 User

                  |

                  ↓

          React Frontend

                  |

                  ↓

            FastAPI Backend

                  |

        ---------------------

        |                   |

        ↓                   ↓

   PostgreSQL          AI Pipeline

        |

        ↓

   Subscription Data


                  |

                  ↓

              Stripe API
```

---

# 🛠️ Tech Stack

## Frontend

| Technology   | Purpose           |
| ------------ | ----------------- |
| React.js     | UI development    |
| Vite         | Build tool        |
| Tailwind CSS | Styling           |
| Axios        | API communication |

---

## Backend

| Technology | Purpose       |
| ---------- | ------------- |
| FastAPI    | REST API      |
| Python     | Backend logic |
| Pydantic   | Validation    |
| Uvicorn    | Server        |

---

## AI Stack

| Technology            | Purpose             |
| --------------------- | ------------------- |
| LangChain             | AI workflow         |
| LLM APIs              | Response generation |
| Sentence Transformers | Embeddings          |
| Qdrant                | Vector search       |
| PyMuPDF               | Resume parsing      |

---

## Database

| Technology | Purpose          |
| ---------- | ---------------- |
| PostgreSQL | Data persistence |
| Supabase   | Database hosting |

---

## Payments

| Technology      | Purpose              |
| --------------- | -------------------- |
| Stripe Checkout | Subscription payment |
| Stripe Webhooks | Payment confirmation |

---

# 📂 Project Structure

```
LaunchPad-AI-Pro/

│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   │
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── routes/
│   │   ├── models/
│   │   └── services/
│   │
│   ├── requirements.txt
│   └── .env
│
└── README.md
```

---

# ⚙️ Local Setup

## Clone Repository

```bash
git clone <repository-url>

cd LaunchPad-AI-Pro
```

---

# Backend Setup

```bash
cd backend

python -m venv venv
```

Activate:

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create `.env`

```env
DATABASE_URL=your_database_url

STRIPE_SECRET_KEY=your_stripe_secret_key

STRIPE_WEBHOOK_SECRET=your_webhook_secret

AI_API_KEY=your_ai_api_key

FRONTEND_URL=http://localhost:5173
```

Run:

```bash
uvicorn app.main:app --reload
```

Backend:

```
http://localhost:8000
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```
http://localhost:5173
```

---

# 💳 Stripe Testing

Test payment card:

```
Card:
4242 4242 4242 4242

Expiry:
Any future date

CVV:
Any 3 digits
```

---

# 🔌 API Endpoints

## Resume Review

```
POST /api/review
```

Input:

```json
{
 "resume":"resume content",
 "job_description":"target role description"
}
```

Output:

```json
{
 "score":85,
 "feedback":"AI generated suggestions"
}
```

---

## Stripe

Create Checkout:

```
POST /api/stripe/create-checkout-session
```

Webhook:

```
POST /api/stripe/webhook
```

---

# 🚀 Deployment

## Frontend

Hosted on:

```
Vercel
```

Environment:

```
VITE_API_URL=<backend-url>
```

---

## Backend

Hosted on:

```
Render
```

Start command:

```
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Environment variables:

```
DATABASE_URL

STRIPE_SECRET_KEY

STRIPE_WEBHOOK_SECRET

AI_API_KEY

FRONTEND_URL
```

---

# 🧪 Demo Flow

The deployed demo demonstrates:

1. User visits LaunchPad AI Pro
2. Creates account
3. Uploads resume
4. Enters job description
5. Receives AI resume analysis
6. Saves review history
7. Upgrades to Pro
8. Completes Stripe payment
9. Gets premium access

---

# 🎥 Demo Video

The walkthrough covers:

* Product overview
* Authentication flow
* AI resume analysis
* Dashboard
* Subscription upgrade
* Stripe payment flow

---

# 🔮 Future Improvements

* LinkedIn profile analysis
* Resume template generator
* Interview preparation assistant
* AI cover letter generation
* Job matching recommendations
* Career analytics dashboard

---

# 👩‍💻 Author

**Shivani Hadapad**

GitHub:
https://github.com/Shivani2812999

LinkedIn:
https://www.linkedin.com/in/Shivani-hadapad-1a838717a/

---

# 🌐 Live Demo

Frontend:

```
https://your-vercel-url.vercel.app
```

Backend:

```
https://your-render-url.onrender.com
```

---

# 📌 Repository

```
https://github.com/your-username/LaunchPad-AI-Pro
```
