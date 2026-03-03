# Fantasy Football Dashboard & SQL Showcase

## Overview

This project is an administrative web application designed to interact with and showcase a comprehensive Fantasy Football database implemented in Microsoft SQL Server. It serves as a practical demonstration of various database concepts including schema design, stored procedures, views, user-defined functions, triggers, indexes, and encryption.

The application features a modern, dark-themed UI built with React (`shadcn/ui`, Tailwind CSS) and communicates with a Node.js/Express backend API which interacts directly with the SQL Server database.

This was developed as part of DMDD Course Project.

## Features

- **Backend API:** A Node.js/Express API providing endpoints to manage and retrieve data.
- **Frontend UI:** A React (Vite + TypeScript) single-page application providing an admin dashboard interface.
- **Data Visualization:** Displays data from database tables and views (Players, Performance, Transactions, Logs, Budgets, Top Teams) using styled tables.
- **Stored Procedure Interaction:** UI elements allow users to execute stored procedures like `UpdatePlayerValue`, `GetPlayerPerformance`, and `ComparePlayers` with parameters.
- **UDF Integration:** Displays results calculated by User-Defined Functions (`GetTotalGoals`, `GetPlayerAveragePoints`) directly in relevant data tables.
- **Trigger Demonstration:** Allows users to perform actions (e.g., Add Performance) that activate database triggers (`trg_UpdateTeamPoints`, `trg_LogTransaction`), with the results visible in the Transaction and Log views.
- **Modern UI:** Uses `shadcn/ui` components, Tailwind CSS, `lucide-react` icons, and a custom dark theme with green/orange accents for a clean, modern aesthetic.
- **Routing:** Client-side routing enables navigation between different sections of the dashboard.

## Technology Stack

- **Backend:** Node.js, Express.js, `mssql` (Node driver for SQL Server)
- **Frontend:** React, Vite, TypeScript, Tailwind CSS, `shadcn/ui`, `react-router-dom`, `lucide-react`, `sonner` (for toasts)
- **Database:** Microsoft SQL Server (intended to be run via Docker)
- **Other Tools:** Docker Desktop, Git, Node Package Manager (npm)

## Project Structure (Monorepo)

The project is organized as a monorepo with two main packages:

```text
fantasy-football-ui/
├── backend/
│   ├── node_modules/
│   ├── routes/
│   ├── db.js        # Database connection logic
│   ├── package.json
│   └── server.js    # Express server setup
├── ui/              # React Frontend application
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── components/ # shadcn UI components + custom components
│   │   ├── lib/        # Utilities (e.g., cn from shadcn)
│   │   ├── pages/      # Page components for routing
│   │   ├── types/      # TypeScript type definitions
│   │   ├── App.tsx     # Main application component with routing
│   │   ├── index.css   # Global styles & Tailwind directives
│   │   └── main.tsx    # Application entry point
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
├── .gitignore       # Git ignore rules for the monorepo
└── README.md        # This file
```

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended, includes npm)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or another way to run SQL Server)
- [Git](https://git-scm.com/)
- A SQL Client (e.g., [Azure Data Studio](https://azure.microsoft.com/en-us/products/data-studio), SSMS)
- Text Editor/IDE (e.g., [VS Code](https://code.visualstudio.com/))

## Setup and Installation

### 1. Database Setup (SQL Server via Docker)

- **Start SQL Server Container:** Ensure you have a Microsoft SQL Server instance running. Using Docker is recommended. Start a container, making sure to:
  - Accept the End-User License Agreement (`-e "ACCEPT_EULA=Y"`).
  - Set a strong password for the `sa` user (`-e "SA_PASSWORD=YourStrong(!)Password"`). **Remember this password!**
  - Map the SQL Server port (usually 1433) to your host machine (`-p 1433:1433`).
  - Example `docker run` command (adjust image name/version if needed):
    ```bash
    docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourStrong(!)Password" -p 1433:1433 --name sql_server_demo -d [mcr.microsoft.com/mssql/server:latest](https://mcr.microsoft.com/mssql/server:latest)
    ```
- **Connect & Run Scripts:**
  - Connect to the running SQL Server instance using Azure Data Studio or your preferred SQL client (Server: `localhost,1433`, Login: `sa`, Password: YourStrong(!)Password).
  - Execute the provided `.sql` scripts **in the following order** to create the database, schema, objects, and insert sample data:
    1.  `Create Tables PSM Implementation.txt` (Creates database and tables)
    2.  `P5 PSM Implementation Script.txt` (Inserts sample data)
    3.  `Encryption Script P5 PSM Implementation.txt` (Sets up password encryption - note: not used by current UI)
    4.  `Indexes Script PSM Implementation.txt` (Creates performance indexes)
    5.  `PSM Implementation Script.txt` (Creates Views, SPs, UDFs, Triggers, TransactionLog table)

### 2. Backend API Setup

- **Navigate:** Open a terminal in the project's root directory and navigate to the backend folder:
  ```bash
  cd backend
  ```
- **Configure Database Connection:**
  - Open the `backend/db.js` file.
  - Locate the `dbConfig` object.
  - Update the `user`, `password`, `server`, and `database` fields to match your SQL Server setup (especially the password you set when starting the Docker container).
  ```javascript
  const dbConfig = {
    user: "sa",
    password: "YourStrong(!)Password", // <-- UPDATE THIS
    server: "localhost", // Usually correct for Docker with port mapping
    database: "FantasyFootball",
    // ... options ...
  };
  ```
  _(Note: For production, use environment variables for credentials instead of hardcoding.)_
- **Install Dependencies:**
  ```bash
  npm install
  ```

### 3. Frontend UI Setup

- **Navigate:** Open another terminal (or use the same one) in the project's root directory and navigate to the frontend folder:
  ```bash
  cd ../ui
  # or from root: cd ui
  ```
- **Install Dependencies:**
  ```bash
  npm install
  ```
  _(This also installs `shadcn/ui` components based on the configuration.)_

## Running the Application

You need to run both the backend API and the frontend development server concurrently.

1.  **Start Backend API:**

    - Navigate to the `backend` directory in your terminal.
    - Run: `node server.js`
    - The API should start and log `Server is running on http://localhost:3010`.

2.  **Start Frontend UI:**

    - Navigate to the `ui` directory in a separate terminal window.
    - Run: `npm run dev`
    - The frontend development server should start and provide a URL, typically `http://localhost:3030`. It might open automatically in your browser.

3.  **Access Application:**
    - Open your web browser and navigate to `http://localhost:3030`.

## Showcasing SQL Features

This application demonstrates various SQL features through its UI:

- **Views:**
  - `/performance`: Displays data directly from `ViewPlayerPerformance`.
  - `/top-teams`: Displays data from `TopTeamsView`, highlighting ranks 1-3.
  - `/budget`: Displays data from `BudgetManagementView`.
- **Stored Procedures (SPs):**
  - `/players`: The "Edit Value" button/dialog calls `UpdatePlayerValue` SP via the backend API.
  - `/gameweek-performance`: Entering a Gameweek ID calls `GetPlayerPerformance` SP via the API.
  - `/compare-players`: Entering Player/Season IDs calls `ComparePlayers` SP via the API.
- **User-Defined Functions (UDFs):**
  - `/players`: The "Total Goals" and "Avg Points" columns display results calculated by calling `dbo.GetTotalGoals` and `dbo.GetPlayerAveragePoints` in the backend API query.
- **Triggers:**
  - `/add-performance`: Submitting this form inserts into `PLAYER_PERFORMANCE`.
  - This action fires `trg_UpdateTeamPoints`, which updates team points (visible in Budget View indirectly) and inserts into `FANTASY_TRANSACTION`.
  - The insert into `FANTASY_TRANSACTION` fires `trg_LogTransaction`, which inserts into `TransactionLog`.
  - **Demonstration:** After adding performance, navigate to `/transactions` and `/logs` to see the new entries automatically created by the trigger chain.

---
