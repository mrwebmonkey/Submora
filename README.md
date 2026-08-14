# Submora

> **Submit. Review. Improve.**

Submora is a full-stack project submission and review platform designed for students and teachers.

Students can submit their academic projects with descriptions, technologies, screenshots, live demos, and GitHub repositories. Teachers can manage batches, review submissions, approve or reject projects, and provide feedback.

---

## ✨ Features

### 👨‍🎓 Student

- Student registration and login
- JWT-based authentication
- Join batches using unique invite codes
- Submit academic projects
- Add project title and description
- Add technology stack
- Upload project screenshots
- Upload video demonstrations
- Add GitHub repository
- Add live project URL
- Track project submission status
- View teacher feedback
- View submitted projects

### 👨‍🏫 Teacher

- Teacher registration and login
- JWT-based authentication
- Create and manage batches
- Generate unique batch invite codes
- Set batch deadlines
- View student submissions
- Review submitted projects
- Approve projects
- Reject projects
- Provide feedback to students
- Track pending and approved submissions
- View review history

### 📊 Project Review Workflow

```text
Student
   │
   ▼
Submit Project
   │
   ▼
Pending Review
   │
   ├───────────────┐
   ▼               ▼
Approved        Rejected
   │               │
   ▼               ▼
Completed       Feedback
                   │
                   ▼
             Student Improves
```

---

## 🚀 How Submora Works

### 1. Teacher Creates a Batch

A teacher creates a batch and receives a unique invite code.

```text
Teacher
   ↓
Create Batch
   ↓
Generate Invite Code
   ↓
Share Code with Students
```

### 2. Student Joins the Batch

Students use the invite code to join the teacher's batch.

### 3. Student Submits a Project

Students can provide:

- Project title
- Description
- Category
- Tech stack
- GitHub repository
- Live demo
- Screenshots
- Video demonstration

### 4. Teacher Reviews the Project

The teacher can inspect the complete submission and decide:

```text
Pending
   │
   ├──→ Approved
   │
   └──→ Rejected + Feedback
```

### 5. Student Receives Feedback

Students can view the project's current status and feedback provided by the teacher.

---

## 🛠️ Tech Stack

### Frontend

- React
- React Router
- Tailwind CSS
- Lucide React
- Axios
- Sonner
- Vite

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Cookie Parser
- CORS
- Multer

### Cloud Services

- Cloudinary — Image and video uploads
- MongoDB Atlas — Database

---

## 📁 Project Structure

```text
Submora/
│
├── frontend/
│   │
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── content/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── ...
│   │
│   ├── .env.example
│   ├── package.json
│   └── ...
│
├── backend/
│   │
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── util/
│   ├── lib/
│   ├── index.js
│   ├── .env.example
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

---

## 🔐 Authentication

Submora uses JWT-based authentication.

After login, the backend generates a JWT containing the user's ID and role.

Example:

```js
{
  id: userId,
  role: "student"
}
```

or:

```js
{
  id: userId,
  role: "teacher"
}
```

The authentication token is stored in an HTTP-only cookie.

Protected routes verify the token before allowing access to restricted resources.

---

## 🗄️ Database Models

### Student

Stores:

- Full name
- Email
- Password
- University roll number
- Joined batches
- Submitted projects

### Teacher

Stores:

- Full name
- Email
- Password
- Created batches

### Batch

Stores:

- Batch title
- Description
- Deadline
- Invite code
- Teacher
- Project submissions

### Project

Stores:

- Title
- Description
- Tech stack
- Screenshots
- Video demo
- Live URL
- Repository URL
- Category
- Status
- Teacher feedback
- Reviewer
- Review date
- Review history
- Batch
- Student owner

---

## 📌 Project Status

Projects can have three statuses:

```text
Pending
Approved
Rejected
```

The default status is:

```js
Pending
```

Teachers can update the project status after reviewing a submission.

---

## ⚙️ Environment Variables

The frontend and backend use separate environment files.

### Backend

Create:

```text
backend/.env
```

Example:

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### Frontend

Create:

```text
frontend/.env
```

For Vite:

```env
VITE_BACKEND_URL=http://localhost:3000
```

> Never commit your actual `.env` files to GitHub.

Use `.env.example` files to document the required environment variables.

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/submora.git
```

```bash
cd submora
```

---

### 2. Setup Backend

Go to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```text
.env
```

Add your MongoDB, JWT, and Cloudinary credentials.

Start the backend:

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:3000
```

---

### 3. Setup Frontend

Open another terminal and go to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create:

```text
.env
```

Add:

```env
VITE_BACKEND_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

The frontend will usually run on:

```text
http://localhost:5173
```

---

## 🔌 API Structure

The main API sections include:

```text
/api/student/auth
/api/teacher/auth
/api/project
/api/batch
```

Protected API routes use JWT authentication through HTTP-only cookies.

---

## 🔒 Security

Submora implements several basic security practices:

- Password hashing using bcrypt
- JWT authentication
- HTTP-only authentication cookies
- Role-based authorization
- Protected API routes
- Environment variables for sensitive credentials
- CORS configuration
- Input validation

---

## 🎨 UI & Design

Submora uses a modern dark interface designed around the project submission workflow.

The core workflow is:

```text
Submit → Review → Feedback → Result
```

The application provides separate experiences for:

- Students
- Teachers

The landing page uses the Submora brand identity:

```text
[S] Submora
```

---

## 📚 What I Learned

This project was built as a hands-on full-stack development project.

Through Submora, I worked with:

- React application architecture
- React Router
- REST APIs
- Express.js
- MongoDB and Mongoose
- JWT authentication
- HTTP-only cookies
- Role-based authorization
- File uploads
- Cloudinary
- Axios
- Protected routes
- CRUD operations
- React state management
- API error handling
- Frontend/backend integration
- Environment variable management
- Git and GitHub

---

## 🚧 Future Improvements

Some possible future improvements include:

- Email notifications
- Project search and filtering
- Advanced teacher analytics
- Student performance analytics
- Project version history
- Multiple project reviewers
- PDF report generation
- Assignment creation
- Automated plagiarism detection
- AI-assisted project feedback
- Production deployment improvements

---

## 🤝 Contributing

This project was primarily created as a learning and portfolio project.

If you find a bug or have an idea for improvement, feel free to open an issue or submit a pull request.

---

## 📄 License

This project is licensed under the ISC License.

---

## 👨‍💻 Author

**Saurabh Sharma**

Full-stack development project built with React, Node.js, Express, and MongoDB.

---

<p align="center">
  <strong>Submora</strong>
  <br />
  Submit. Review. Improve.
</p>
