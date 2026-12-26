# 🚀 TalentStage — AI-Powered Freelancer Marketplace

**Discover Talent. Showcase Creativity. Build Together.**

TalentStage is an AI-powered creator and freelancer marketplace that connects talented freelancers with clients looking for skilled professionals. It provides an end-to-end ecosystem where freelancers can showcase their portfolios, discover opportunities, submit proposals, collaborate with clients, and manage their earnings.

With AI-powered matching, proposal evaluation, portfolio feedback, and skill verification, TalentStage makes hiring smarter and freelancing more accessible.

> Developed as part of **DevFusion: The Developers Hackathon 2.0 — Problem Statement #26, Problem Statement 4.**

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [AI-Powered Capabilities](#-ai-powered-capabilities)
- [Technology Stack](#-technology-stack)
- [Application Architecture](#-application-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Configuration](#-environment-configuration)
- [Application Workflow](#-application-workflow)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [Acknowledgements](#-acknowledgements)

## 🌟 Overview

Traditional freelancing platforms often make it difficult for emerging creators to demonstrate their actual capabilities and for clients to identify the right talent efficiently.

TalentStage addresses this challenge by bringing together:

- **Freelancer Portfolio Management:** Build professional profiles and showcase projects, skills, and experience.
- **Project Marketplace:** Discover opportunities, post requirements, and connect with potential collaborators.
- **Smart Hiring:** Use AI-assisted candidate matching and proposal evaluation to support hiring decisions.
- **Collaboration:** Communicate, manage projects, and track deliverables.
- **Community:** Share knowledge, discover resources, and connect with other professionals.

The platform supports three account roles: Freelancer, Client, and Both.

## ✨ Key Features

### 👨‍💻 1. Freelancer Dashboard

A dedicated workspace for freelancers to manage their professional presence and opportunities.

- Create and manage professional profiles.
- Add biographies, skills, education, and work experience.
- Specify hourly rates and availability.
- Build rich portfolios with project descriptions, technologies, and media.
- Browse available freelance projects.
- Submit proposals with customized bids, timelines, and cover messages.
- Track projects, payments, and professional activity.
- Showcase client reviews and ratings.

### 🏢 2. Client Dashboard

A dedicated workspace that helps clients manage their hiring requirements.

- Create and publish freelance projects.
- Define project descriptions, budgets, deadlines, and required skills.
- Discover suitable freelancers.
- Review and evaluate submitted proposals.
- Shortlist and communicate with potential candidates.
- Manage ongoing projects and deliverables.
- Track project progress and payment activities.
- Save promising freelancer profiles.

### 🤝 3. Community & Collaboration

A collaborative environment where freelancers can connect and grow professionally.

- Share professional achievements, tips, and resources.
- Participate in community discussions.
- Interact with other freelancers and clients.
- Communicate through integrated messaging.
- Build professional connections.

### 💳 4. Payments & Earnings

A payment-management experience designed to provide transparency throughout freelance projects.

- Track earnings and payment activities.
- View pending and completed payments.
- Monitor payment-related transactions.
- Support project-based payment workflows.
- Simulate platform commission calculations.

*Payment and transaction functionality is intended for sandbox/demo use rather than real-money settlement.*

### 🎨 5. Portfolio Management

Help freelancers communicate their expertise through professional project showcases.

- Create and manage portfolio projects.
- Highlight technical skills and creative work.
- Organize projects and supporting information.
- Present work in an accessible, professional layout.

---

## 🧠 AI-Powered Capabilities

TalentStage integrates AI-assisted functionality to improve the experience for both freelancers and clients.

| AI Feature | Description |
|---|---|
| Smart Freelancer Matching | Identifies suitable freelancers based on project requirements and profile information. |
| AI Proposal Evaluation | Helps clients assess proposal relevance, clarity, and overall value. |
| Portfolio Coach | Provides suggestions to improve portfolio presentation and project descriptions. |
| AI Hiring Assistant | Supports clients in evaluating hiring requirements and potential candidates. |
| AI Career Assistance | Helps freelancers improve their professional presentation. |

The AI capabilities are designed to reduce manual effort, improve decision-making, and help freelancers present their work more effectively.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database / ORM | Prisma |
| AI Integration | Groq API, LLM-based assistance |
| API Communication | REST APIs |
| Authentication | Token-based authentication |
| Package Management | npm |
| Version Control | Git & GitHub |

---

## 🏗️ Application Architecture

TalentStage follows a client-server architecture with separate frontend and backend applications.

```text
                 TALENTSTAGE
                      |
          +-----------+-----------+
          |                       |
     FRONTEND                  BACKEND
     React + Vite             Node.js
          |                  Express.js
          |                       |
          |                  REST APIs
          |                       |
          |              +--------+--------+
          |              |        |        |
          |           Prisma   Auth     AI Services
          |              |        |        |
          |              +--------+--------+
          |                       |
          +------------------- Database
```

### Architecture Workflow

1. Users interact with the React-based frontend.
2. The frontend communicates with backend REST API endpoints.
3. The backend processes requests through dedicated routes and middleware.
4. Prisma handles database interactions.
5. AI-related services support portfolio assistance and hiring workflows.
6. Responses are returned to the frontend for presentation.

---

## 📁 Project Structure

```text
freelancer-app/
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   │
│   ├── src/
│   │   ├── lib/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── index.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ai/
│   │   │   ├── client/
│   │   │   ├── layout/
│   │   │   ├── posts/
│   │   │   ├── proposals/
│   │   │   └── ui/
│   │   │
│   │   ├── contexts/
│   │   ├── data/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── .gitignore
└── package.json
```

---

## ⚙️ Getting Started

Follow these steps to run TalentStage locally.

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- Git
- A configured database supported by the Prisma schema
- Groq API key (for AI-powered functionality)

### 1. Clone the repository

```bash
git clone https://github.com/Muthalagammai-123/freelancer-app.git
```

```bash
cd freelancer-app
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure backend environment

Create a `.env` file inside the backend directory using the provided `.env.example` as a reference.

Configure the required database connection, authentication secrets, and AI credentials according to the backend configuration.

### 4. Set up the database

Generate the Prisma client:

```bash
npx prisma generate
```

Apply database migrations if the project has migrations configured:

```bash
npx prisma migrate dev
```

### 5. Start the backend

Run the development script defined in `backend/package.json`.

```bash
npm run dev
```

### 6. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 7. Configure frontend environment

Create a `.env` file inside the frontend directory using `.env.example`.

For local development, configure the API URL and other required public frontend settings.

**Security:** Never expose private API keys, database credentials, or authentication secrets through frontend environment variables. Keep the Groq API key on the backend.

### 8. Start the frontend

Run the development script defined in `frontend/package.json`.

```bash
npm run dev
```

The frontend and backend should now be running locally.

Refer to the respective package scripts and configuration files for the exact ports and startup commands.

---

## 🔄 Application Workflow

### Freelancer Workflow

1. Register and select the Freelancer role.
2. Complete the professional profile.
3. Add skills, experience, and portfolio projects.
4. Browse available freelance opportunities.
5. Submit proposals with customized bids and timelines.
6. Communicate with clients.
7. Manage ongoing work and track earnings.

### Client Workflow

1. Register and select the Client role.
2. Create a project with requirements and budget.
3. Discover relevant freelancers.
4. Review submitted proposals.
5. Shortlist and communicate with candidates.
6. Hire freelancers and manage project progress.
7. Track payments and project completion.

---

## 🔮 Future Enhancements

The following capabilities represent opportunities to extend the platform further:

- AI-generated skill assessments with verified skill badges.
- Advanced freelancer ranking using portfolio quality, ratings, skills, and budget compatibility.
- AI-generated structured project briefs with suggested deliverables and timelines.
- Milestone-based payment release and approval workflows.
- Downloadable project reports and earnings statements.
- Advanced identity verification workflows.
- Weekly skill challenges and featured community submissions.
- Paid and free mentorship matching.
- Pro Freelancer subscriptions with featured profiles and priority matching.
- Advanced analytics for freelancers and clients.

---

## 🤝 Contributing

Contributions, feature suggestions, and improvements are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---

## 🏆 Acknowledgements

Developed for:

**DevFusion — The Developers Hackathon 2.0**

**Problem Statement #26 — TalentStage: Creator & Freelancer Portfolio + Hiring Marketplace**

---

## 👩‍💻 Author

**Muthalagammai S.**

GitHub: [Muthalagammai-123](https://github.com/Muthalagammai-123)

**Repository:** [freelancer-app](https://github.com/Muthalagammai-123/freelancer-app)

---

⭐ If you find TalentStage interesting, consider giving this repository a star!

*TalentStage — Where Talent Meets Opportunity.*