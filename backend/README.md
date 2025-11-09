Run: pip install -r requirements.txt && uvicorn app.main:app --reload --port 8000
# Full-Stack Todo Application

This is a simple Full-Stack Todo application built using:
- **Backend:** Python (FastAPI)
- **Frontend:** React (Parcel Bundler)
- **Data Storage:** In-memory list (for demo)

## 💡 Features
- Add new todo items
- Display list of todo items
- Delete todo items
- Auto refresh UI after changes

---

## 🛠️ Setup Instructions

### 1️⃣ Backend Setup (FastAPI)
```bash
cd backend
pip install -r requirements.txt     # or manually install fastapi & uvicorn
uvicorn app.main:app --reload --port 8000

TODO_Fullstack/
  ├── backend/
  │   └── app/
  │       └── main.py
  └── frontend/
      ├── public/
      │   └── index.html
      └── src/
          ├── App.js
          └── index.js
