# Library Place Reservation — Full-Stack (4-Tier Architecture)

> Part 3 of a three-stage project: [JavaFX desktop app](https://github.com/Ygtcyl/library-place-reservation-javafx) → [Spring Boot REST API](https://github.com/Ygtcyl/library-place-reservation-api) → **Full-stack React app**

This project is a full-stack reservation system for managing:
- students
- places (building/floor/room/seat)
- reservations between students and places

It includes:
- a `Spring Boot` backend (`Java + JPA + PostgreSQL`)
- a `React` frontend (`Vite + Axios + React-Bootstrap`)
- `JasperReports`-based PDF generation for all main entities

The goal is to keep the business flow simple while following common software architecture practices.

---

## Project Structure

Main directories:

- `LPM_P/backend` -> Backend API and PDF report generation
- `LPM_P/reactui` -> Frontend web interface
- `LPM_P/backend/src/main/resources/*.jrxml` -> Jasper report templates

Important backend folders:

- `LPM_P/backend/src/main/java/com/sau/backend/controller` -> REST controllers (API endpoints)
- `LPM_P/backend/src/main/java/com/sau/backend/service` -> Business logic layer
- `LPM_P/backend/src/main/java/com/sau/backend/repository` -> Data access (JPA repositories)
- `LPM_P/backend/src/main/java/com/sau/backend/model` -> Entity models
- `LPM_P/backend/src/test` -> Backend test classes

Important frontend folders:

- `LPM_P/reactui/src/components/student` -> Student UI logic
- `LPM_P/reactui/src/components/place` -> Place UI logic
- `LPM_P/reactui/src/components/reservation` -> Reservation UI logic
- `LPM_P/reactui/src/App.jsx` -> Main screen selection and routing by state

---

## 4-Tier Architecture (Main Logic)

This project follows a practical 4-tier architecture:

1. **Presentation Tier (Frontend)**
   - React components render forms/tables/modals.
   - User actions trigger HTTP requests via `axios`.

2. **API Tier (Controller Layer)**
   - Spring REST controllers receive requests (`/student`, `/place`, `/reservation`).
   - Controllers validate request basics and return HTTP responses.

3. **Business Tier (Service Layer)**
   - Services handle domain logic (especially reservation join/details flow).
   - This keeps controllers thinner and easier to maintain.

4. **Data Tier (Repository + Database)**
   - JPA repositories communicate with PostgreSQL.
   - Entities map Java objects to database tables.

### Data Flow

`React UI` -> `Controller` -> `Service` -> `Repository` -> `PostgreSQL` -> response back to UI.

---

## Backend Logic

Backend module: `LPM_P/backend`

Core responsibilities:
- CRUD APIs for students, places, reservations
- Reservation join endpoint for richer reservation listing (`/reservation/join`)
- PDF generation endpoints:
  - `/student/student-pdf`
  - `/place/place-pdf`
  - `/reservation/reservation-pdf`

Technologies used:
- `Spring Boot`
- `Spring Web MVC`
- `Spring Data JPA`
- `PostgreSQL Driver`
- `Lombok`
- `JasperReports`

Configuration file:
- `LPM_P/backend/src/main/resources/application.properties`

Database settings are read from environment variables (defaults in brackets):
- `DB_URL` (`jdbc:postgresql://localhost:5432/lpm_p4`)
- `DB_USERNAME` (`postgres`)
- `DB_PASSWORD` (`postgres`)

---

## Frontend Logic

Frontend module: `LPM_P/reactui`

Core responsibilities:
- List/add/update/delete students
- List/add/update/delete places
- List/add/update/delete reservations
- Trigger PDF generation by opening backend PDF endpoints in a new tab

API base URL:
- `LPM_P/reactui/.env`
- `VITE_APP_API_URL=http://localhost:8080`

How it works:
- Components call backend with `axios`.
- The reservation screen also fetches related student/place data for dropdowns.
- Bootstrap-based UI keeps forms and tables simple and readable.

---

## How PDF Generation Works

PDF generation is handled on the backend:

1. Controller fetches data from repository.
2. Data is wrapped in `JRBeanCollectionDataSource`.
3. `.jrxml` template is compiled (`std.jrxml`, `plc.jrxml`, `rsv.jrxml`).
4. Report is filled and exported using `JasperExportManager`.
5. PDF file is saved to desktop path configured in controllers:
   - `C:/Users/merto/OneDrive/Masaüstü`

Frontend only triggers this process by calling PDF endpoints.

---

## Connection Between Backend + Frontend + PDF

- Frontend sends API calls to backend (`http://localhost:8080`).
- Backend performs database operations and returns JSON data.
- For report buttons, frontend opens PDF endpoints.
- Backend generates PDF from database content and saves it as a file.

So the same domain data is used in:
- UI tables/forms (frontend),
- REST API responses (backend),
- report documents (PDF).

---

## Prerequisites

Before running:

- `Java 24` (according to Gradle toolchain)
- `Gradle` (or use Gradle wrapper if present)
- `Node.js` + `npm`
- `PostgreSQL` running locally on port `5432`
- Database created: `lpm_p4`

---

## Run the Application

Open two terminals.

### 1) Run Backend

From project root:

```powershell
cd .\LPM_P\backend
gradle bootRun
```

Backend default URL:
- `http://localhost:8080`

### 2) Run Frontend

From project root:

```powershell
cd .\LPM_P\reactui
npm install
npm run dev
```

Frontend default URL (Vite):
- `http://localhost:5173`

---

## How to Test Backend

### A) Automated test (basic)

Existing test class:
- `LPM_P/backend/src/test/java/com/sau/backend/BackendApplicationTests.java`

Run:

```powershell
cd .\LPM_P\backend
gradle test
```

### B) Manual API test

Use browser/Postman/curl:

- `GET http://localhost:8080/student`
- `GET http://localhost:8080/place`
- `GET http://localhost:8080/reservation`
- `GET http://localhost:8080/reservation/join`

For CRUD:
- `POST /add`
- `PUT /update/{id}`
- `DELETE /delete/{id}`

For PDF:
- `GET /student/student-pdf`
- `GET /place/place-pdf`
- `GET /reservation/reservation-pdf`

Expected:
- JSON responses for CRUD/list endpoints
- PDF success message for PDF endpoints and files created on desktop

---

## How to Test Frontend

1. Start backend and frontend.
2. Open `http://localhost:5173`.
3. Test each screen:
   - **Students**: add, edit, delete, list refresh
   - **Places**: add, edit, delete, list refresh
   - **Reservations**: add with selected student/place, edit, delete
4. Click each PDF download button and verify:
   - backend returns success
   - related PDF file is created

What to check:
- form validation behavior
- table updates after CRUD actions
- error behavior when backend is down

---

## How to Test 4-Tier Architecture End-to-End

Simple end-to-end scenario:

1. Add a new student from frontend.
2. Backend controller receives request.
3. Service/repository write to PostgreSQL.
4. Frontend table shows new student from API response.
5. Generate student PDF.
6. Verify new student appears in the generated report.

If this flow works, all tiers are connected correctly:
- Presentation -> API -> Business -> Data -> Report output.

---

## Notes

- CORS is configured for frontend origin `http://localhost:5173`.
- PDF output path is currently hard-coded in controllers.
- Report templates are in `LPM_P/backend/src/main/resources`.

