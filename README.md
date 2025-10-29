# ✨ Simple Todo List - Full Stack Web Application

A beautiful and modern full-stack Todo List application built with Node.js, Express, MongoDB, and vanilla JavaScript. This project demonstrates a complete DevOps pipeline from local development to Azure Kubernetes Service (AKS) deployment.

![Todo App](https://img.shields.io/badge/Status-Ready-green)
![Node.js](https://img.shields.io/badge/Node.js-v14+-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-v4+-green)
![Docker](https://img.shields.io/badge/Docker-Ready-blue)
![Kubernetes](https://img.shields.io/badge/Kubernetes-AKS-326CE5)

---

## 🎯 DevOps Lab Exam Project

This project fulfills all requirements for the Cloud Computing Deployment Pipeline exam:

✅ **Application Development** - Full-stack Todo app  
✅ **Containerization** - Docker & Docker Compose  
✅ **Image Publishing** - Docker Hub  
✅ **Cloud Deployment** - Azure Kubernetes Service  
✅ **Version Control** - Git & GitHub  

---

## 📋 Features

- ✅ Create new tasks
- 📝 View all tasks
- ✏️ Edit existing tasks
- ✓ Mark tasks as complete/incomplete
- 🗑️ Delete tasks
- 📊 Track task statistics (Total, Completed, Pending)
- 🎨 Beautiful and responsive UI
- 🚀 RESTful API
- 💾 MongoDB database integration
- 🐳 Fully Dockerized
- ☸️ Kubernetes-ready

---

## 🏗️ Project Structure

```
simple-todo-app/
│
├── backend/
│   ├── server.js              # Express server and API routes
│   ├── package.json           # Backend dependencies
│   ├── Dockerfile             # Backend Docker image
│   ├── .dockerignore          # Docker ignore file
│   ├── .env                   # Environment variables
│   └── check-db.js            # Database verification script
│
├── frontend/
│   ├── index.html             # Frontend UI (HTML/CSS/JS)
│   ├── Dockerfile             # Frontend Docker image
│   ├── nginx.conf             # Nginx configuration
│   └── .dockerignore          # Docker ignore file
│
├── k8s/
│   ├── mongodb-deployment.yaml    # MongoDB Kubernetes config
│   ├── backend-deployment.yaml    # Backend Kubernetes config
│   └── frontend-deployment.yaml   # Frontend Kubernetes config
│
├── docker-compose.yml         # Local Docker orchestration
├── README.md                  # This file
├── DEPLOYMENT-GUIDE.md        # Complete deployment instructions
└── QUICK-START.md             # Quick reference guide
```

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling (with gradients and animations)
- **Vanilla JavaScript** - Functionality
- **Fetch API** - HTTP requests
- **Nginx** - Web server (in Docker)

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Database
- **MongoDB** - NoSQL database

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Kubernetes** - Container orchestration
- **Azure AKS** - Managed Kubernetes service
- **Git/GitHub** - Version control

---

## 🚀 Quick Start

### Local Development (Without Docker)

**Prerequisites:**
- Node.js (v14+)
- MongoDB
- npm

**Steps:**
```bash
# 1. Start MongoDB
net start MongoDB

# 2. Install backend dependencies
cd backend
npm install

# 3. Start backend server
npm start

# 4. Open frontend
# Open frontend/index.html in your browser
```

### Local Development (With Docker)

**Prerequisites:**
- Docker Desktop

**Steps:**
```bash
# Navigate to project root
cd simple-todo-app

# Start all services
docker-compose up -d

# Access application
# Frontend: http://localhost:8080
# Backend API: http://localhost:5000/tasks

# Stop services
docker-compose down
```

---

## 🐳 Docker Deployment

### Build Images

```bash
# Build backend image
docker build -t todo-backend:latest ./backend

# Build frontend image
docker build -t todo-frontend:latest ./frontend
```

### Push to Docker Hub

```bash
# Login to Docker Hub
docker login

# Tag images
docker tag todo-backend:latest YOUR_USERNAME/todo-backend:latest
docker tag todo-frontend:latest YOUR_USERNAME/todo-frontend:latest

# Push images
docker push YOUR_USERNAME/todo-backend:latest
docker push YOUR_USERNAME/todo-frontend:latest
```

---

## ☸️ Kubernetes Deployment (Azure AKS)

### Prerequisites
- Azure account
- Azure CLI installed
- kubectl installed

### Deploy to AKS

```bash
# 1. Connect to AKS cluster
az aks get-credentials --resource-group todo-app-rg --name todo-app-cluster

# 2. Deploy MongoDB
kubectl apply -f k8s/mongodb-deployment.yaml

# 3. Deploy Backend
kubectl apply -f k8s/backend-deployment.yaml

# 4. Deploy Frontend
kubectl apply -f k8s/frontend-deployment.yaml

# 5. Get external IPs
kubectl get services
```

**For detailed deployment instructions, see [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md)**

---

## 📚 Documentation

- **[DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md)** - Complete deployment guide with screenshots requirements
- **[QUICK-START.md](QUICK-START.md)** - Quick reference for common commands

---

## 🔌 API Endpoints

### Backend API (Port 5000)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task (title or completed status) |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/` | Health check |

### Example Requests

**Get all tasks:**
```bash
curl http://localhost:5000/tasks
```

**Create a task:**
```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries"}'
```

**Update a task:**
```bash
curl -X PUT http://localhost:5000/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

**Delete a task:**
```bash
curl -X DELETE http://localhost:5000/tasks/TASK_ID
```

---

## 🧪 Testing

### Verify Database

```bash
cd backend
node check-db.js
```

This will show:
- Database name
- Collections
- All tasks with their status
- Statistics (Total, Completed, Pending)

### Test Docker Containers

```bash
# Check running containers
docker ps

# View logs
docker-compose logs -f

# Test backend API
curl http://localhost:5000/tasks

# Access frontend
# Open http://localhost:8080 in browser
```

### Test Kubernetes Deployment

```bash
# Check pods
kubectl get pods

# Check services
kubectl get services

# View logs
kubectl logs <pod-name>

# Access application
# Open http://<EXTERNAL-IP> in browser
```

---

## 📦 Deployment Links

**Note:** Replace with your actual deployment links

- **GitHub Repository:** `https://github.com/YOUR_USERNAME/simple-todo-app-devops`
- **Docker Hub Backend:** `https://hub.docker.com/r/YOUR_USERNAME/todo-backend`
- **Docker Hub Frontend:** `https://hub.docker.com/r/YOUR_USERNAME/todo-frontend`
- **Azure Application:** `http://<FRONTEND_EXTERNAL_IP>`
- **Backend API:** `http://<BACKEND_EXTERNAL_IP>:5000`

---

## 🐛 Troubleshooting

### Local Development Issues

**MongoDB connection error:**
```bash
# Start MongoDB service
net start MongoDB

# Or check if running
sc query MongoDB
```

**Port already in use:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process
taskkill /PID <PID> /F
```

### Docker Issues

**Containers not starting:**
```bash
# Remove all containers and rebuild
docker-compose down -v
docker-compose up --build
```

**Image build fails:**
```bash
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache
```

### Kubernetes Issues

**Pods not running:**
```bash
# Check pod status
kubectl describe pod <pod-name>

# View logs
kubectl logs <pod-name>

# Delete and recreate
kubectl delete pod <pod-name>
```

**External IP pending:**
```bash
# Wait 5-10 minutes, then check
kubectl get services -w
```

---

## 💰 Cost Considerations

When deployed to Azure AKS:
- **Estimated cost:** $50-60/month
- **Stop cluster when not needed:**
  ```bash
  az aks stop --name todo-app-cluster --resource-group todo-app-rg
  ```
- **Delete everything:**
  ```bash
  az group delete --name todo-app-rg --yes
  ```

---

## 🤝 Contributing

This project is for educational purposes. Feel free to fork and modify!

---

## 📄 License

This project is open-source and available for educational purposes.

---

## 👨‍💻 Author

Created as a DevOps lab exam project demonstrating:
- Full-stack development
- Docker containerization
- Kubernetes orchestration
- Azure cloud deployment
- Git version control

---

## 📞 Support

For issues or questions:
1. Check the [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md)
2. Review troubleshooting section above
3. Check Azure/Docker/Kubernetes logs

---

**Happy Coding & Deploying! 🚀**

---

## 🎓 Exam Scoring Rubric

| Task | Component | Marks | Status |
|------|-----------|-------|--------|
| **Task 1** | Local app running | 2 | ✅ |
| | Dockerfiles created | 3 | ✅ |
| | Docker build & run | 3 | ✅ |
| | Push to Docker Hub | 2 | ⏳ |
| **Task 2** | Create AKS cluster | 3 | ⏳ |
| | Deploy to AKS | 4 | ⏳ |
| | Public IP exposure | 3 | ⏳ |
| **Task 3** | Create GitHub repo | 1 | ⏳ |
| | Add project files | 2 | ⏳ |
| | Git commands usage | 2 | ⏳ |
| **Total** | | **25** | |

---
