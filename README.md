# 🕌 HifzTrack

**HifzTrack** is a web application built to help Quran teachers and students track Hifz (memorization) progress efficiently.  
It allows users to manage student profiles, record their memorization progress, and update or review each student's status over time.

It consists of a React frontend (Vite) and an Express + PostgreSQL backend.

---

## 🌟 Features

- 👨‍🏫 Add, edit, and delete student records  
- 📖 Track each student’s Surah, Juz, and Ayah memorization progress  
- 🔄 Update progress status (In Progress / Completed)  
- 🕒 Automatically records creation and update timestamps  
- 🧭 Clean and responsive interface (React + Bootstrap)  
- 🔒 Secure backend connection with PostgreSQL using environment variables  

---

## 🧰 Tech Stack

**Frontend:** React (Vite)  
**Backend:** Node.js (Express)  
**Database:** PostgreSQL  
**Styling:** CSS / Bootstrap  
**Version Control:** Git + GitHub  

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/hifztrack.git
cd hifztrack
```

### 2. Server setup
```bash
cd server
npm install
```

Create a `.env` file in the server folder with your database credentials:
```ini
DB_USER=your_username
DB_HOST=localhost
DB_NAME=hifztrack
DB_PASSWORD=your_password
DB_PORT=5432
```

Start the backend:
```bash
nodemon index.js
```

### 3. Client setup
```bash
cd ../client
npm install
npm run dev
```

Then open:
👉 http://localhost:5173

## 🔌 API (important endpoints)

**Students**

- `GET /students` — list students

- `POST /students` — create student

- `PUT /students/:id` — update student

- `DELETE /students/:id` — delete student

**Hifz Progress**

- `GET /progress?` (filter/paginate) — list progress entries (with query params)

- `GET /progress/:student_id` — list progress for one student

- `POST /progress` — add progress

- `PATCH /progress/:id` — update progress entry

- `DELETE /progress/:id` — delete progress entry

The frontend Axios instance `client/src/api/axios.js` should point to your backend base URL (e.g. `http://localhost:3000`). You can use a frontend `.env` (ignored) to store the base URL.

## 🗄️ Folder Structure
```pgsql
📦 HIFZTRACK
├── 📄 .gitignore
├── 📄 README.md
│
├── 📂 client                  # React (Vite) frontend
│   ├── 📂 node_modules/
│   ├── 📂 public/
│   │   └── 
│   │
│   ├── 📂 src
│   │   ├── 📂 api
│   │   │   └── axios.js
│   │   │
│   │   ├── 📂 assets
│   │   │   └── (images, icons, etc.)
│   │   │
│   │   ├── 📂 components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Navbar.css
│   │   │   ├── Footer.jsx
│   │   │   ├── Footer.css
│   │   │   ├── StudentList.jsx
│   │   │   ├── StudentList.css
│   │   │   ├── StudentForm.jsx
│   │   │   ├── StudentForm.css
│   │   │   ├── ProgressTracker.jsx
│   │   │   └── ProgressTracker.css
│   │   │
│   │   ├── 📂 pages
│   │   │   └── (Home.jsx, About.jsx, Login.jsx — optional)
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── 📄 package.json
│   ├── 📄 vite.config.js
│   └── 📄 eslint.config.js
│   └── 📄 .gitignore
│   └── 📄 index.html
│   └── 📄 package-lock.json
│
├── 📂 server                  # Express + PostgreSQL backend
│   ├── 📂 node_modules/
│   ├── 📄 package.json
│   ├── 📄 package-lock.json
│   ├── 📄 index.js
│   ├── 📄 db.js
│   ├── 📄 .env                # (contains DB credentials – ignored by git)
│   └── 📂 migrations/         # (optional)
│
└── 📄 package.json            # (optional root-level if you ever add one)
```

## 🛡 Security: environment variables & gitignore

Make sure you **do not** commit `server/.env`. Put this in the root `.gitignore` (example snippet):
**Inside .gitignore:**
```gitignore
# Root ignore
node_modules/
.env
server/.env
client/.env

# client / server specific
/client/node_modules
/server/node_modules
/client/dist
/client/build
```

(Your root `.gitignore` should already include these — verify before committing.)

## 🚀 Future Plans

- Add authentication (teacher/student login)

- Include visual progress charts

- Enable data export (PDF/Excel)

- Implement Tailwind CSS for modern UI

## ✨ Author

**Aarzoo**
👩‍💻 Full Stack Developer | Hafiz-e-Quran | Educator
📍 Mangalore, India