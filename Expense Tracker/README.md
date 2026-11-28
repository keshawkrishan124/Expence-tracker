# Expense Tracker

A full-stack backend project demonstrating data handling and visual presentation.

## Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- Chart.js for visualization

## Run Locally
1. `npm install`
2. Create `.env` with `PORT`, `MONGO_URI`, `JWT_SECRET`
3. Start MongoDB
4. `npm run dev`
5. Visit http://localhost:5000

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| POST | /api/expenses | Add expense |
| GET | /api/expenses?category=Food&month=2024-05 | List with filters |
| PUT | /api/expenses/:id | Update |
| DELETE | /api/expenses/:id | Delete |
| GET | /api/analytics/category-summary | Pie data |
| GET | /api/analytics/monthly-trend | Bar data |
| GET | /api/analytics/total | Total spent |

## Features
- ✅ User-scoped data (JWT)
- ✅ CRUD with validation
- ✅ Category & month filtering
- ✅ MongoDB aggregation for analytics
- ✅ Live dashboard with Chart.js