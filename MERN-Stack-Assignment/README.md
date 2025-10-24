# MERN Stack Machine Test: Admin & Agent Management System

## Project Overview
This application is a basic MERN stack system designed for an Admin to manage agents, upload customer lists via CSV/XLSX, and distribute the list items equally among the agents.

## Features
1. **Admin Login:** Authenticated using JWT.
2. **Agent Management:** Admin can create new agents.
3. **List Upload & Distribution:** Uploads CSV/XLSX files, validates the content, and distributes the items evenly among 5 active agents.
4. **Task Viewing:** Agents can view the tasks assigned specifically to them.

## 🛠️ Technology Stack
* **Backend:** Node.js, Express.js, MongoDB (Mongoose)
* **Authentication:** JSON Web Tokens (JWT) and Bcrypt
* **File Handling:** Multer, csv-parser, xlsx
* **Frontend:** React.js / Next.js

## ⚙️ Setup and Installation

### Prerequisites
* Node.js (v14+)
* MongoDB Instance (Local or Cloud like MongoDB Atlas)

### Step 1: Clone the Repository
```bash
git clone <YOUR_REPO_URL>
cd MERN-Stack-Assignment