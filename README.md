# Beauty Parlour Management System

This project contains a React frontend and Django backend with MySQL support.

## Backend Setup

1. Create a Python virtual environment and activate it.
2. Install dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```
3. Create the MySQL database and user, then set environment variables:
   ```bash
   set MYSQL_DATABASE=beauty_parlour_db
   set MYSQL_USER=root
   set MYSQL_PASSWORD=1234
   set MYSQL_HOST=127.0.0.1
   set MYSQL_PORT=3306
   ```
4. Create a `backend/.env` file or copy `backend/.env.example` and fill in your MySQL credentials.

   Run migrations from the project root:
   ```bash
   python manage.py makemigrations salon
   python manage.py migrate
   ```

   If you prefer environment variables instead of a `.env` file, set them in PowerShell before running migrations:
   ```powershell
   set MYSQL_DATABASE=beauty_parlour_db
   set MYSQL_USER=root
   set MYSQL_PASSWORD=1234
   set MYSQL_HOST=127.0.0.1
   set MYSQL_PORT=3306
   ```

5. Start the backend from the project root:
   ```bash
   python manage.py runserver
   ```

## Frontend Setup

1. Install dependencies from the frontend folder:
   ```bash
   cd frontend
   npm install
   ```
2. Start the React app:
   ```bash
   npm start
   ```

## API Endpoints

- `GET /api/services/`
- `GET /api/customers/`
- `GET /api/stylists/`
- `GET /api/appointments/`
- `GET /api/dashboard/` (requires login)
- `POST /api/login/`
- `POST /api/register/`
- `POST /api/services/`
- `PATCH /api/services/<id>/`
- `DELETE /api/services/<id>/`
- `POST /api/customers/`
- `PATCH /api/customers/<id>/`
- `DELETE /api/customers/<id>/`
- `POST /api/stylists/`
- `PATCH /api/stylists/<id>/`
- `DELETE /api/stylists/<id>/`
- `POST /api/appointments/`
- `PATCH /api/appointments/<id>/`
- `DELETE /api/appointments/<id>/`
