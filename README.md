# Scheduler - Social Media Automation Platform

Scheduler is a full-stack web application designed to help users manage, schedule, and automate social media posts across multiple platforms. It provides an intuitive dashboard, AI-powered content creation, account management, and scheduling features to streamline social media workflows.

---

## ✨ Features
- Post Scheduling - Plan and publish posts automatically
- AI Content Composer - Generate captions and content using AI
- Dashboard - Centralized control and analytics view
- Multi-Account Support - Manage multiple social media accounts
- Media Uploads - Store and manage media files

---

## 🛠️ Tech Stack
- 🌐 Frontend
  - React + TypeScript
  - Vite
  - Tailwind CSS
- 🖥️ Backend
  - Node.js + Express
  - MongoDB
  - JWT Authentication
  - Cloudinary
  - Node-cron

---

## ⚙️ Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/KankshitDev/social-scheduler
cd social-scheduler
```


### 2. Install dependencies

#### - Frontend
```bash
cd client
npm install
```

#### - Backend
```bash
cd server
npm install
```

### 3. Configure environment variables
- Refer to .env files in both client/ and server/

### 4. Start Backend
```bash
cd server
npm run server
```
### 5. Start Frontend
```bash
cd client
npm run dev
```
### 6. Access the app
- Frontend: http://localhost:5173  
- Backend: http://localhost:3000

---

## 🔐 Environment Variables
#### - Frontend
```env
VITE_API_BASE_URL="http://localhost:3000"
```

#### - Backend
```env
MONGODB_URI="_____mongodb_uri_____/scheduler"
JWT_SECRET="ANY_SECRET_TEXT"
ZERNIO_API_KEY="_____zernio_api_key_____"
GEMINI_API_KEY="_____gemini_api_key_____"
LEONARDO_API_KEY="_____leonardo_api_key_____"
CLOUDINARY_CLOUD_NAME="_____cloudinary_cloud_name_____"
CLOUDINARY_API_KEY="_____cloudinary_api_key_____"
CLOUDINARY_API_SECRET="_____cloudinary_api_secret_____"
```
---

  ## 🙏 Acknowledgement
- [Zernio](https://zernio.com)
- [Cloudinary](https://cloudinary.com)
- [Leonardo AI](https://leonardo.ai/api)
- [Gemini API](https://aistudio.google.com/app/api-keys)
