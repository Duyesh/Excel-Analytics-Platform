# 📈 Excel Analytics Platform

## Platform Description

The **Excel Analytics Platform** is a full-stack web application designed to transform large, unwieldy Excel datasets into **interactive 3D charts and visualizations**. It provides a secure, modern, and efficient way for users to upload their spreadsheet data and immediately gain insights through dynamic charting tools.

---

## 🌟 Key Features

* **Secure Authentication:** Implemented with **JWT (JSON Web Tokens)** for protected registration and login.
* **Robust File Handling:** Utilizes **Multer** and **SheetJS (xlsx)** to securely upload and parse large Excel files into a structured JSON format.
* **Data Persistence:** Backend architecture supports storing parsed Excel data in **MongoDB** for later retrieval and analysis.
* **Interactive Visualization:** Frontend uses **React** to display data in a responsive table and generate various analytics, including **3D charts** (using a relevant charting library like Recharts or Three.js).
* **Modern Stack:** Built on the **MERN-adjacent stack** (MongoDB, Express, React/Vite, Node.js) with styling powered by **Tailwind CSS**.

---

## 🛠 Tech Stack

The platform is divided into two main components:

### Backend (Node.js / Express)

| Component | Technology | Purpose |
| :--- | :--- | :--- |
| **Server** | **Node.js, Express.js** | Handles all API routes and application logic. |
| **Database** | **MongoDB** | Data storage for user accounts and parsed Excel data. |
| **Auth** | **jsonwebtoken** | Secure JWT-based authentication and protected routes. |
| **File Handling** | **Multer, SheetJS (xlsx)** | Middleware for file uploads and parsing Excel files. |

### Frontend (React / Vite)

| Component | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | **Vite, React** | Fast development server and interactive UI components. |
| **Styling** | **Tailwind CSS** | Utility-first framework for rapid, responsive design. |
| **HTTP Client** | **Axios** | Making secure, authenticated requests to the backend API. |
| **Charting** | **Recharts (or similar)** | Displaying data summaries and interactive charts. |

---

## 🚀 Getting Started

Follow these steps to get the development environment running on your local machine.

### Prerequisites

You must have the following software installed:

* **Node.js** (LTS version recommended)
* **npm** (Node Package Manager)
* A running **MongoDB instance** (local or cloud-hosted)

### Installation

#### 1. Clone the Repository

#### 2. Set Up the Backend
Navigate to the backend directory:
cd Backend
Install dependencies:

Bash
npm install

Configure Environment Variables: Create a file named .env in the Backend folder and add your configuration details of JWT_SECRET and MONGO_URI.

Start the backend server:
node server.js
The backend server should now be running, typically on port 5000.

#### 3. Set Up the Frontend
Open a new terminal session and navigate to the frontend directory:
cd ../Frontend

Install dependencies:
npm install
npm run dev

The frontend app should now be accessible in your browser (usually at http://localhost:5173).

🗺 Usage Flow
Register/Login: New users must first register an account and then log in using the secure forms.
Access Dashboard: Upon successful login, the user is redirected to the protected dashboard route.
Upload File: Use the file upload form to select and submit an Excel (.xlsx or .xls) file.
View Data: The backend parses the file and returns a JSON payload, which the frontend displays as a clear, searchable table.
Analytics & Charts: The application calculates summary statistics (row count, column details) and renders interactive charts based on the processed data.

🤝 Contributing
We welcome contributions! If you have suggestions or want to improve the platform, please fork the repository and open a Pull Request.
