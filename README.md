# Submission Details
**Name:** ARTHUR MURIUKI MUIRURI 

**Email:** arthurmuriuki06@gmail.com

---

# Mini Application Workflow Tracker

This is a full-stack application workflow tracker built for the Junior-Mid Django/React Full-Stack Developer take-home assignment. It features a Django backend utilizing Django Ninja for the API, and a React frontend (via Vite) styled with Tailwind CSS.

## Setup Instructions

## Prerequisites

Before running the application, ensure you have the following installed:
* **Python:** 3.10 or higher
* **Node.js:** 18.0 or higher (LTS recommended)
* **npm:** 9.0 or higher

  
### 1. How to run the backend
1. Navigate to the backend directory: `cd backend`
2. Create a virtual environment: `python -m venv venv`
3. Activate the virtual environment:
   - Windows: `.\venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
   *(Note: Ensure `django-cors-headers` and `django-ninja` are installed)*
5. Run the server: `python manage.py runserver`
   The API will be available at `http://127.0.0.1:8000/api/`

### 2. How to run migrations
Make sure your virtual environment is activated and you are in the `backend` directory.
1. Create migrations for the tracker app: `python manage.py makemigrations tracker`
2. Apply migrations to the SQLite database: `python manage.py migrate`

### 3. How to run the frontend
1. Open a new terminal and navigate to the frontend directory: `cd frontend`
2. Install the Node packages: `npm install`
3. Start the development server: `npm run dev`
4. Open your browser to the local URL provided (usually `http://localhost:5173/`)

---

## Project Notes

### Assumptions Made
* **Authentication/Authorization:** I assumed that for this mini-tracker, role-based access control (e.g., standard users vs. reviewers) was not required, so all workflow actions are exposed on the frontend for demonstration purposes. 
* **Database:** I utilized the default SQLite database as it provides the easiest setup for reviewers evaluating the code locally without needing Docker or a local Postgres instance.
* **Tracking Numbers:** Assumed a randomly generated UUID would suffice for unique tracking numbers upon application creation.

### What I would improve with more time
1. **User Authentication:** Implement JWT authentication to restrict "Submit" to applicants and "Review/Decide" to admin reviewers.
2. **Form Validation & Error Handling:** Add more robust frontend validation (e.g., React Hook Form + Zod) and elegant toast notifications for API errors rather than standard alerts.
3. **Testing:** Write unit tests for the Django Ninja endpoints to ensure the state machine transitions cannot be bypassed, and React Testing Library tests for the UI components.
4. **Pagination:** Implement backend pagination and frontend infinite scroll or page numbers on the `ApplicationList` to handle a large database of applications.

## Project Showcase

### Application Dashboard
![Dashboard](./screenshots/dashboard.png)

### Create New Application
![Create Form](./screenshots/create_form.png)

### Application types
![Create Form](./screenshots/application_type.png)

### Reviewer Decision Workflow
![Decision View](./screenshots/decision_view.png)

### Interactive API Documentation (Django Ninja)
![API Docs](./screenshots/api_docs.png)
