# 🌾 Wheat-Mill Management System

A full-stack web application for managing wheat mill operations including sessions, sales, debts, drivers, expenses, and partners.

## 🚀 Tech Stack

- **Backend**: Django REST Framework + SQLite
- **Frontend**: React + TypeScript + Vite + TailwindCSS
- **Language**: Arabic (RTL support)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Python 3.8+** - [Download](https://www.python.org/downloads/)
- **Node.js 16+** - [Download](https://nodejs.org/)
- **Git** - [Download](https://git-scm.com/)

## 🛠️ Quick Setup

### Option 1: Automated Setup (Recommended)

Run the setup script from the project root:

```powershell
.\setup.ps1
```

This will:
- ✅ Check Python and Node.js installations
- ✅ Create Python virtual environment
- ✅ Install all backend dependencies
- ✅ Run database migrations
- ✅ Install all frontend dependencies

### Option 2: Manual Setup

#### Backend Setup

```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
```

#### Frontend Setup

```powershell
cd frontend
npm install
```

## 🚀 Running the Application

### Option 1: Automated Startup (Recommended)

From the project root:

```powershell
.\start_dev.ps1
```

This will:
- ✅ Start Django backend on **http://127.0.0.1:8888**
- ✅ Start Vite frontend on **http://localhost:5173**
- ✅ Automatically open your browser

### Option 2: Manual Startup

**Terminal 1 - Backend:**
```powershell
cd backend
.\venv\Scripts\activate
python manage.py runserver 8888
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

Then open your browser to **http://localhost:5173**

## 🛑 Stopping the Servers

Run the stop script:

```powershell
.\stop_dev.ps1
```

Or manually close the PowerShell windows, or use Task Manager to kill the processes.

## ⚙️ Configuration

### Ports
- **Backend**: 8888 (Django)
- **Frontend**: 5173 (Vite)

### Backend Configuration
- **Database**: SQLite (`backend/db.sqlite3`)
- **Language**: Arabic (`ar`)
- **Timezone**: `Asia/Baghdad`
- **CORS**: Configured for `http://localhost:5173`

### Frontend Configuration
- **API Proxy**: `/api` → `http://localhost:8888`
- **Port**: 5173

## 📁 Project Structure

```
wheat-mill-2-sys/
├── backend/                 # Django REST API
│   ├── venv/               # Python virtual environment
│   ├── manage.py           # Django management script
│   ├── wheat_mill/         # Main Django project
│   ├── api/                # API app
│   ├── db.sqlite3          # SQLite database
│   └── requirements.txt    # Python dependencies
├── frontend/               # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
├── setup.ps1              # Setup script
├── start_dev.ps1          # Startup script
├── stop_dev.ps1           # Stop script
└── README.md              # This file
```

## 🎯 Key Features

- 📊 **Session Management**: Track wheat mill sessions
- 💰 **Sales Tracking**: Record sales with payment types (cash/debts)
- 📝 **Debt Management**: Track customer debts and payments
- 🚚 **Driver Jobs**: Manage driver transport jobs
- 💸 **Expenses**: Record session expenses
- 🤝 **Partners**: Manage business partners with profit sharing
- 🖨️ **Print Reports**: Generate printable reports for all modules
- 🔐 **Authentication**: User authentication system

## 🔧 Troubleshooting

### Port Already in Use

If you see errors about ports being in use:

```powershell
# Find and kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Find and kill process on port 8888
netstat -ano | findstr :8888
taskkill /PID <PID> /F
```

Or simply run `.\stop_dev.ps1`

### Virtual Environment Issues

If the virtual environment is corrupted:

```powershell
cd backend
Remove-Item -Recurse -Force venv
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend Dependencies Issues

```powershell
cd frontend
Remove-Item -Recurse -Force node_modules
npm install
```

### Database Issues

To reset the database:

```powershell
cd backend
Remove-Item db.sqlite3
.\venv\Scripts\activate
python manage.py migrate
```

## 📝 API Endpoints

- **Sessions**: `/api/sessions/`
- **Sales**: `/api/sales/`
- **Debts**: `/api/debts/`
- **Drivers**: `/api/driver-jobs/`
- **Expenses**: `/api/expenses/`
- **Partners**: `/api/partners/`

## 🎨 Development

### Adding New Features

1. **Backend**: Add models in `backend/api/models.py`
2. **Backend**: Add serializers in `backend/api/serializers.py`
3. **Backend**: Add views in `backend/api/views.py`
4. **Backend**: Add URLs in `backend/api/urls.py`
5. **Frontend**: Add components in `frontend/src/components/`
6. **Frontend**: Add pages in `frontend/src/pages/`

### Running Migrations

After changing models:

```powershell
cd backend
.\venv\Scripts\activate
python manage.py makemigrations
python manage.py migrate
```

## 📄 License

This project is private and proprietary.

## 👨‍💻 Support

For issues or questions, please contact the development team.

---

**Made with ❤️ for Wheat-Mill Management**
