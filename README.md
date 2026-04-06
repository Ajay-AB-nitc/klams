# Kerala Assembly Elections Tracker (KLAMS) 🇮🇳

KLAMS (Kerala Legislative Assembly Management System) is a comprehensive, full-stack web application designed to track and visualize historical election data, legislative members, and government formations in the beautiful state of Kerala, India.

## ✨ Features

- **Interactive Geo-Map:** Visually interact with Kerala constituencies. Map coloring dynamically reflects the seats won in the 2021 election.
- **Detailed MLA Profiles:** Explore premium, visually appealing profiles containing age, party affiliation, district, constituency, and rich legislative history timelines for individual MLAs.
- **Data Viewer & Explorer:** Search through exhaustive global search tables.
- **Modern Responsive UI:** Built with best-in-class UI/UX practices, boasting glassmorphism, responsive data grids, smooth page transitions, and dark modes.
- **Robust Relational Data:** Driven by an optimized PostgreSQL dataset detailing elections, candidates, results, coalitions, governments, and oppositions spanning several years.

## 🚀 Technologies Used

### Frontend
- **[React](https://reactjs.org/)**: The core framework driving the dynamic user interface.
- **JavaScript (ES6+)**: Logic and interactivity.
- **Vite**: Ultra-fast frontend tooling and bundling.
- **Vanilla CSS3**: Tailored premium styling using modern CSS variables, CSS grid/flexbox, animations, and pseudo-elements (No heavy CSS frameworks to keep things blazing fast).
- **React Router**: Seamless client-side routing.

### Backend
- **[Node.js](https://nodejs.org/en/)**: High-performance JavaScript server runtime.
- **[Express.js](https://expressjs.com/)**: RESTful API creation and routing.
- **[Neon DB](https://neon.tech/)**: Serverless, scalable **PostgreSQL** hosting. Neon abstracts away database management and provides scalable, fast connections.
- **node-postgres (pg)**: PostgreSQL client for Node.js.

## 📁 Project Structure

```bash
klams/
├── client/         # React Frontend
│   ├── public/     # Static assets (including map data)
│   └── src/        # React components, pages, CSS, and application logic
└── server/         # Node.js/Express Backend
    ├── src/
    │   ├── controllers/ # Request handlers logic
    │   ├── routes/      # Express API endpoint definitions
    │   └── db/          # Database connection configurations & schema
    └── ...
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js (v16.x or newer recommended)
- A Neon PostgreSQL URI

### 1. Backend Setup
1. Navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file on the root or within the server folder as configured, adding your Neon DB URI:
   ```env
   DATABASE_URL=postgres://[user]:[password]@[neon-hostname]/[dbname]?sslmode=require
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. In a new terminal tab, navigate to the `client/` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 3. Usage
- The application will typically spin up locally at `http://localhost:5173`.
- Navigate to the frontend page to explore the Geomap and MLA statistics!

## 📜 Database Schema
The foundation of the project is built on carefully normalized SQL tables ensuring complete historical tracking:
- `MLA` (Details of the individual)
- `Constituency`, `District`, `Party` 
- `Election`, `Candidate`, `Election_Contest`, `Election_Result`
- `MLA_Term` (Bridges MLAs, Parties, Constituencies to specific elections)
- `Coalition`, `Government`, `Opposition`

---
*Built with ❤️ for tracking legislative history.*
