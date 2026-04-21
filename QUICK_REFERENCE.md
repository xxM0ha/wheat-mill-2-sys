# Wheat-Mill Quick Reference Guide

## Project Location
```
d:\W2\wheat-mill-2-sys\
```

## Important Ports (RESERVED)
- **Backend (Django)**: Port 8888
- **Frontend (Vite)**: Port 5173

⚠️ **DO NOT USE THESE PORTS** for other projects!

## Quick Commands

### Start the Application
```powershell
cd d:\W2\wheat-mill-2-sys
.\start_dev.ps1
```
This will:
- Start Django backend on http://127.0.0.1:8888
- Start Vite frontend on http://localhost:5173
- Automatically open your browser

### Stop the Application
```powershell
cd d:\W2\wheat-mill-2-sys
.\stop_dev.ps1
```

### First Time Setup (Already Done)
```powershell
cd d:\W2\wheat-mill-2-sys
.\setup.ps1
```

## Access the Application
- **Main Application**: http://localhost:5173
- **Backend API**: http://127.0.0.1:8888/api/
- **Django Admin**: http://127.0.0.1:8888/admin/

## Project Structure
```
wheat-mill-2-sys/
├── backend/              # Django REST API
│   ├── venv/            # Python virtual environment
│   ├── api/             # Main API app
│   ├── wheat_mill/      # Django settings
│   └── db.sqlite3       # Database
├── frontend/            # React + TypeScript + Vite
│   ├── src/
│   └── node_modules/
├── start_dev.ps1        # Start servers
├── stop_dev.ps1         # Stop servers
├── setup.ps1            # Initial setup
└── README.md            # Full documentation
```

## Common Tasks

### View Backend Logs
Check the PowerShell window titled "Django backend"

### View Frontend Logs
Check the PowerShell window titled "Vite frontend"

### Reset Database
```powershell
cd d:\W2\wheat-mill-2-sys\backend
Remove-Item db.sqlite3
.\venv\Scripts\activate
python manage.py migrate
```

### Reinstall Frontend Dependencies
```powershell
cd d:\W2\wheat-mill-2-sys\frontend
Remove-Item -Recurse -Force node_modules
npm install
```

### Create Django Superuser
```powershell
cd d:\W2\wheat-mill-2-sys\backend
.\venv\Scripts\activate
python manage.py createsuperuser
```

## Troubleshooting

### Port Already in Use
Run the stop script first:
```powershell
.\stop_dev.ps1
```

Or manually kill processes:
```powershell
# Find process on port 8888
netstat -ano | findstr :8888
taskkill /PID <PID> /F

# Find process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Servers Won't Start
1. Make sure you ran setup.ps1 first
2. Check that Python and Node.js are installed
3. Check the PowerShell windows for error messages

### Database Errors
Run migrations:
```powershell
cd d:\W2\wheat-mill-2-sys\backend
.\venv\Scripts\activate
python manage.py migrate
```

## Development Workflow

### Making Backend Changes
1. Edit files in `backend/api/`
2. If you changed models, run:
   ```powershell
   cd backend
   .\venv\Scripts\activate
   python manage.py makemigrations
   python manage.py migrate
   ```
3. Django auto-reloads on file changes

### Making Frontend Changes
1. Edit files in `frontend/src/`
2. Vite auto-reloads on file changes
3. Check browser console for errors

## API Endpoints
- Sessions: `/api/sessions/`
- Sales: `/api/sales/`
- Debts: `/api/debts/`
- Drivers: `/api/driver-jobs/`
- Expenses: `/api/expenses/`
- Partners: `/api/partners/`

## Key Features
- Arabic language support (RTL)
- Session management
- Sales tracking (cash/debts)
- Debt management
- Driver job tracking
- Expense recording
- Partner profit sharing
- Printable reports

## Notes
- The database is SQLite (file-based)
- Backend runs on Django 6.0+
- Frontend uses React 18 + TypeScript
- Styling with TailwindCSS
- Icons from Lucide React
- Charts with Recharts

---
For detailed documentation, see README.md
