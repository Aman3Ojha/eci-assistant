# Election Process Education Assistant (ECI Assistant)

An interactive, AI-powered educational web application designed to help Indian citizens navigate the electoral process with confidence. It features comprehensive guides on voter registration, an interactive EVM/VVPAT simulator, a myth-busting section, and a live Q&A assistant.

[![Deployed on Google Cloud Run](https://img.shields.io/badge/Deployed-Cloud_Run-blue.svg)](https://eci-assistant-app-865288590967.us-central1.run.app)

## Features

- **Voter Journey Wizard:** A step-by-step interactive guide from filling out Form 6 to polling day guidelines.
- **EVM / VVPAT Simulator:** Experience the 7-second rule and cast a mock vote safely.
- **Myth Buster:** Fact-checking interface to combat misinformation regarding elections and voting.
- **Interactive Q&A:** Ask questions directly to the AI assistant to get verified answers about electoral procedures.
- **Beautiful UI:** Developed with modern glassmorphism design, unified backgrounds, and engaging animations.

## Tech Stack

### Frontend
- **Framework:** React + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Shadcn-style components
- **Icons:** Lucide React

### Backend
- **Framework:** FastAPI (Python)
- **Features:** REST endpoints, CORS enabled, serves static frontend files, and integrates NLP/Chat routing.

## How to Run Locally

To run the full stack locally, you need two terminal windows:

### 1. Start the Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
*The backend API will run at `http://localhost:8000`*

### 2. Start the Frontend (Vite)
Open a new terminal window:
```bash
cd eci-assistant
npm install
npm run dev
```
*The frontend will run at `http://localhost:5173`*

## Deployment

This application is containerized and deployed seamlessly to **Google Cloud Run**. The frontend is built into the `dist` folder and served dynamically by the FastAPI backend to ensure a single, fast deployed service.

## Disclaimer

This is an **Educational AI Assistant**, NOT an official portal of the Election Commission of India (ECI). All information provided is for educational purposes. Always verify on [eci.gov.in](https://eci.gov.in).
