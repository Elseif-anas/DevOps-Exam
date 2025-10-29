# 🚀 DevOps Deployment Pipeline - Complete Guide

## Student Project: Simple Todo List Application
**Full Stack Application with Docker & Kubernetes Deployment**

---

## 📋 Project Overview

This project demonstrates a complete DevOps deployment pipeline from local development to Azure Kubernetes Service (AKS).

**Technology Stack:**
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Containerization:** Docker, Docker Compose
- **Orchestration:** Kubernetes (AKS)
- **Version Control:** Git, GitHub
- **Cloud Platform:** Microsoft Azure

---

## 📁 Project Structure

```
simple-todo-app/
├── backend/
│   ├── server.js              # Express API server
│   ├── package.json           # Node.js dependencies
│   ├── Dockerfile             # Backend Docker image
│   ├── .dockerignore          # Docker ignore file
│   └── .env                   # Environment variables
├── frontend/
│   ├── index.html             # Frontend UI
│   ├── Dockerfile             # Frontend Docker image
│   ├── nginx.conf             # Nginx configuration
│   └── .dockerignore          # Docker ignore file
├── k8s/
│   ├── mongodb-deployment.yaml    # MongoDB K8s config
│   ├── backend-deployment.yaml    # Backend K8s config
│   └── frontend-deployment.yaml   # Frontend K8s config
├── docker-compose.yml         # Local Docker orchestration
└── README.md                  # This file
```

---

## ✅ Task 1: Dockerization & Local Deployment (10 Marks)

### Step 1: Verify Application Runs Locally (2 Marks)

**Prerequisites:**
- Node.js installed (v14+)
- MongoDB installed and running
- npm package manager

**Commands:**
```powershell
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start MongoDB (if not running)
net start MongoDB

# Run the application
npm start

# Expected output:
# 🚀 Server is running on http://localhost:5000
# ✅ MongoDB connected successfully!
```

**Frontend Testing:**
- Open `frontend/index.html` in a browser
- Test adding, editing, completing, and deleting tasks
- Verify database connection using `node check-db.js`

**Screenshot Requirements:**
- ✅ Application running locally
- ✅ Tasks being created/updated
- ✅ Database verification output

---

### Step 2: Create Dockerfiles (3 Marks)

#### Backend Dockerfile
```dockerfile
# backend/Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
ENV NODE_ENV=production
CMD ["node", "server.js"]
```

#### Frontend Dockerfile
```dockerfile
# frontend/Dockerfile
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose File
```yaml
# docker-compose.yml
version: '3.8'
services:
  mongodb:
    image: mongo:7.0
    ports: ["27017:27017"]
    volumes: [mongodb_data:/data/db]
  
  backend:
    build: ./backend
    ports: ["5000:5000"]
    environment:
      - MONGO_URI=mongodb://mongodb:27017/todo_db
    depends_on: [mongodb]
  
  frontend:
    build: ./frontend
    ports: ["8080:80"]
    depends_on: [backend]
```

**Screenshot Requirements:**
- ✅ Dockerfile contents for backend
- ✅ Dockerfile contents for frontend
- ✅ docker-compose.yml file

---

### Step 3: Build and Run Docker Containers (3 Marks)

**Commands:**
```powershell
# Navigate to project root
cd "d:\DevOps lab exam\simple-todo-app"

# Build and start all containers
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build

# View running containers
docker ps

# View logs
docker-compose logs -f

# Test the application
# Frontend: http://localhost:8080
# Backend: http://localhost:5000/tasks
```

**Verification Steps:**
1. Check all 3 containers are running (mongodb, backend, frontend)
2. Access frontend at `http://localhost:8080`
3. Add/edit/delete tasks to verify functionality
4. Check backend API: `http://localhost:5000/tasks`

**Stop containers:**
```powershell
docker-compose down
```

**Screenshot Requirements:**
- ✅ `docker-compose up` command output
- ✅ `docker ps` showing running containers
- ✅ Application working in browser (localhost:8080)
- ✅ Backend API response

---

### Step 4: Push Images to Docker Hub (2 Marks)

**Commands:**
```powershell
# Login to Docker Hub
docker login
# Enter your Docker Hub username and password

# Build images with tags
docker build -t <YOUR_USERNAME>/todo-backend:latest ./backend
docker build -t <YOUR_USERNAME>/todo-frontend:latest ./frontend

# Example:
docker build -t johnsmith/todo-backend:latest ./backend
docker build -t johnsmith/todo-frontend:latest ./frontend

# Push images to Docker Hub
docker push <YOUR_USERNAME>/todo-backend:latest
docker push <YOUR_USERNAME>/todo-frontend:latest

# Verify images on Docker Hub
# Visit: https://hub.docker.com/r/<YOUR_USERNAME>/
```

**Alternative using docker-compose:**
```powershell
# Tag images
docker tag simple-todo-app-backend:latest <YOUR_USERNAME>/todo-backend:latest
docker tag simple-todo-app-frontend:latest <YOUR_USERNAME>/todo-frontend:latest

# Push
docker push <YOUR_USERNAME>/todo-backend:latest
docker push <YOUR_USERNAME>/todo-frontend:latest
```

**Screenshot Requirements:**
- ✅ `docker login` success
- ✅ `docker build` command execution
- ✅ `docker push` command showing upload progress
- ✅ Docker Hub repository page showing both images

**Docker Hub Links to Submit:**
- Backend: `https://hub.docker.com/r/<YOUR_USERNAME>/todo-backend`
- Frontend: `https://hub.docker.com/r/<YOUR_USERNAME>/todo-frontend`

---

## ☁️ Task 2: Azure Kubernetes Service Deployment (10 Marks)

### Step 1: Create Azure Kubernetes Cluster (3 Marks)

**Using Azure Portal:**

1. **Login to Azure Portal**
   - Go to: https://portal.azure.com
   - Sign in with your credentials

2. **Create Resource Group**
   - Click "Resource groups" → "Create"
   - Resource group name: `todo-app-rg`
   - Region: `East US` or your preferred region
   - Click "Review + Create" → "Create"

3. **Create AKS Cluster**
   - Search for "Kubernetes services"
   - Click "Create" → "Create Kubernetes cluster"
   
   **Basics Tab:**
   - Resource group: `todo-app-rg`
   - Cluster name: `todo-app-cluster`
   - Region: `East US`
   - Kubernetes version: Latest stable
   - Node size: `Standard_B2s` (cost-effective)
   - Node count: `2`
   
   **Review + Create:**
   - Click "Review + Create"
   - Wait 5-10 minutes for cluster creation

**Using Azure CLI (Alternative):**
```powershell
# Install Azure CLI (if not installed)
# Download from: https://aka.ms/installazurecliwindows

# Login to Azure
az login

# Create resource group
az group create --name todo-app-rg --location eastus

# Create AKS cluster
az aks create `
  --resource-group todo-app-rg `
  --name todo-app-cluster `
  --node-count 2 `
  --node-vm-size Standard_B2s `
  --enable-addons monitoring `
  --generate-ssh-keys

# Get credentials
az aks get-credentials --resource-group todo-app-rg --name todo-app-cluster
```

**Screenshot Requirements:**
- ✅ Azure Portal showing AKS cluster creation
- ✅ Resource group with AKS cluster
- ✅ Cluster overview page showing "Running" status

---

### Step 2: Deploy Application to AKS (4 Marks)

**Prerequisites:**
```powershell
# Install kubectl (if not installed)
az aks install-cli

# Verify kubectl connection
kubectl get nodes
# Should show 2 nodes in Ready status
```

**Update Kubernetes YAML files with your Docker Hub username:**

1. Edit `k8s/backend-deployment.yaml`:
   - Replace `<YOUR_DOCKERHUB_USERNAME>` with your actual username

2. Edit `k8s/frontend-deployment.yaml`:
   - Replace `<YOUR_DOCKERHUB_USERNAME>` with your actual username

**Deploy to AKS:**
```powershell
# Navigate to project root
cd "d:\DevOps lab exam\simple-todo-app"

# Deploy MongoDB
kubectl apply -f k8s/mongodb-deployment.yaml

# Wait for MongoDB to be ready
kubectl get pods -w
# Press Ctrl+C when mongodb pod is Running

# Deploy Backend
kubectl apply -f k8s/backend-deployment.yaml

# Deploy Frontend
kubectl apply -f k8s/frontend-deployment.yaml

# Check all deployments
kubectl get deployments

# Check all pods
kubectl get pods

# Check all services
kubectl get services
```

**Verify Deployment:**
```powershell
# Check pod status (all should be Running)
kubectl get pods

# Check service status
kubectl get services

# View logs of a specific pod
kubectl logs <pod-name>

# Example:
kubectl logs backend-deployment-xxxxx-xxxxx
```

**Screenshot Requirements:**
- ✅ `kubectl get nodes` showing cluster nodes
- ✅ `kubectl apply` commands execution
- ✅ `kubectl get pods` showing all pods running
- ✅ `kubectl get services` showing services with IPs

---

### Step 3: Expose Application with Public IP (3 Marks)

**Get External IPs:**
```powershell
# Monitor services until EXTERNAL-IP is assigned (takes 2-5 minutes)
kubectl get services -w

# Press Ctrl+C once you see external IPs

# Get backend IP
kubectl get service backend-service

# Get frontend IP
kubectl get service frontend-service
```

**Expected Output:**
```
NAME                TYPE           EXTERNAL-IP      PORT(S)
backend-service     LoadBalancer   20.25.123.45     5000:30123/TCP
frontend-service    LoadBalancer   20.25.123.46     80:30456/TCP
```

**Update Frontend to Use Backend IP:**

Before accessing the frontend, you need to update the API URL:

1. Get the backend external IP from `kubectl get services`
2. Update `frontend/index.html` line with API_URL:
   ```javascript
   const API_URL = 'http://<BACKEND_EXTERNAL_IP>:5000';
   ```
3. Rebuild and push frontend image:
   ```powershell
   docker build -t <YOUR_USERNAME>/todo-frontend:latest ./frontend
   docker push <YOUR_USERNAME>/todo-frontend:latest
   ```
4. Restart frontend deployment:
   ```powershell
   kubectl rollout restart deployment frontend-deployment
   ```

**Access Your Application:**
- Frontend URL: `http://<FRONTEND_EXTERNAL_IP>`
- Backend API: `http://<BACKEND_EXTERNAL_IP>:5000/tasks`

**Test the Application:**
1. Open frontend URL in browser
2. Add a new task
3. Edit a task
4. Mark task as complete
5. Delete a task
6. Verify all operations work

**Screenshot Requirements:**
- ✅ `kubectl get services` showing EXTERNAL-IPs
- ✅ Browser showing frontend application with external IP
- ✅ Tasks being added/edited in the deployed app
- ✅ Backend API response (visit backend-ip:5000/tasks)

**Important Commands for Troubleshooting:**
```powershell
# Check pod logs
kubectl logs -f <pod-name>

# Describe a pod to see errors
kubectl describe pod <pod-name>

# Restart a deployment
kubectl rollout restart deployment <deployment-name>

# Delete and redeploy
kubectl delete -f k8s/backend-deployment.yaml
kubectl apply -f k8s/backend-deployment.yaml

# Check cluster events
kubectl get events --sort-by=.metadata.creationTimestamp
```

---

## 📦 Task 3: GitHub Repository & Commands (5 Marks)

### Step 1: Create GitHub Repository (1 Mark)

**Option 1: Using GitHub Website**
1. Go to https://github.com
2. Click the "+" icon → "New repository"
3. Repository name: `simple-todo-app-devops`
4. Description: "Full-stack Todo App with Docker & Kubernetes deployment"
5. Choose Public or Private
6. ✅ Add README (optional, we have one)
7. ✅ Add .gitignore: Node
8. Click "Create repository"

**Option 2: Using GitHub CLI**
```powershell
# Install GitHub CLI from: https://cli.github.com/

# Login
gh auth login

# Create repository
gh repo create simple-todo-app-devops --public --description "Full-stack Todo App with Docker & Kubernetes"
```

**Screenshot Requirements:**
- ✅ GitHub repository creation page
- ✅ Repository overview showing it's created

---

### Step 2: Add Project Files to Repository (2 Marks)

**Commands:**
```powershell
# Navigate to project directory
cd "d:\DevOps lab exam\simple-todo-app"

# Initialize Git repository (if not already)
git init

# Configure Git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Create .gitignore file (if not exists)
# Add the following to .gitignore:
# node_modules/
# .env
# *.log

# Add all files
git add .

# Check status
git status

# Commit files
git commit -m "Initial commit: Full-stack Todo app with Docker and K8s configs"

# Add remote origin (replace with your repository URL)
git remote add origin https://github.com/<YOUR_USERNAME>/simple-todo-app-devops.git

# Push to GitHub
git push -u origin main
# If 'main' doesn't work, try: git push -u origin master
```

**Verify Files on GitHub:**
Your repository should contain:
- ✅ backend/ folder with Dockerfile
- ✅ frontend/ folder with Dockerfile
- ✅ k8s/ folder with YAML files
- ✅ docker-compose.yml
- ✅ README.md
- ✅ DEPLOYMENT-GUIDE.md (this file)

**Screenshot Requirements:**
- ✅ `git add` and `git commit` commands
- ✅ `git push` command showing upload
- ✅ GitHub repository showing all files uploaded

---

### Step 3: Use Git Commands Properly (2 Marks)

**Demonstrate Git Workflow:**

```powershell
# 1. Make a change (example: update README)
echo "## Deployment Links" >> README.md
echo "- Docker Hub: https://hub.docker.com/r/<YOUR_USERNAME>/" >> README.md
echo "- Azure App: http://<EXTERNAL_IP>" >> README.md

# 2. Check what changed
git status
git diff

# 3. Stage changes
git add README.md

# 4. Commit with meaningful message
git commit -m "docs: Add deployment links to README"

# 5. Push changes
git push origin main

# 6. View commit history
git log --oneline

# 7. Pull latest changes (if working with team)
git pull origin main

# Additional useful commands:
# Create a new branch
git checkout -b feature/add-screenshots

# Switch back to main
git checkout main

# View remote repository
git remote -v

# Clone repository (on another machine)
git clone https://github.com/<YOUR_USERNAME>/simple-todo-app-devops.git
```

**Common Git Commands Summary:**
| Command | Purpose |
|---------|---------|
| `git init` | Initialize repository |
| `git clone <url>` | Clone remote repository |
| `git status` | Check file status |
| `git add .` | Stage all changes |
| `git add <file>` | Stage specific file |
| `git commit -m "msg"` | Commit with message |
| `git push` | Push to remote |
| `git pull` | Pull from remote |
| `git log` | View commit history |
| `git diff` | View changes |
| `git branch` | List branches |
| `git checkout -b <name>` | Create new branch |

**Screenshot Requirements:**
- ✅ `git add`, `git commit`, `git push` commands
- ✅ `git log` showing commit history
- ✅ `git status` showing clean working tree
- ✅ GitHub repository showing recent commits

---

## 📊 Final Submission Checklist

### Required Links:
```
1. GitHub Repository:
   https://github.com/<YOUR_USERNAME>/simple-todo-app-devops

2. Docker Hub Images:
   - Backend: https://hub.docker.com/r/<YOUR_USERNAME>/todo-backend
   - Frontend: https://hub.docker.com/r/<YOUR_USERNAME>/todo-frontend

3. Azure Application URL:
   http://<FRONTEND_EXTERNAL_IP>

4. Backend API URL:
   http://<BACKEND_EXTERNAL_IP>:5000/tasks
```

### Required Screenshots (organized by task):

**Task 1: Dockerization (10 Marks)**
1. ✅ Application running locally (npm start output)
2. ✅ Frontend UI working locally
3. ✅ Database verification (check-db.js output)
4. ✅ Backend Dockerfile content
5. ✅ Frontend Dockerfile content
6. ✅ docker-compose.yml content
7. ✅ `docker-compose up` command running
8. ✅ `docker ps` showing 3 running containers
9. ✅ Application working on localhost:8080
10. ✅ Docker login success
11. ✅ Docker build commands
12. ✅ Docker push commands with upload progress
13. ✅ Docker Hub repository showing both images

**Task 2: Azure Kubernetes (10 Marks)**
14. ✅ Azure Portal - AKS cluster creation
15. ✅ Azure Portal - Resource group with cluster
16. ✅ AKS cluster overview (Running status)
17. ✅ `kubectl get nodes` showing cluster nodes
18. ✅ `kubectl apply` commands execution
19. ✅ `kubectl get pods` - all pods running
20. ✅ `kubectl get services` - showing external IPs
21. ✅ Frontend application working on external IP
22. ✅ Tasks being managed in deployed app
23. ✅ Backend API response on external IP

**Task 3: GitHub (5 Marks)**
24. ✅ GitHub repository creation
25. ✅ Repository with all files uploaded
26. ✅ `git add`, `git commit`, `git push` commands
27. ✅ `git log` showing commits
28. ✅ GitHub showing recent commits

---

## 🔧 Troubleshooting Guide

### Docker Issues

**Problem: Port already in use**
```powershell
# Kill process on port
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use different ports in docker-compose.yml
```

**Problem: Build fails**
```powershell
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache
```

### Kubernetes Issues

**Problem: Pods not starting**
```powershell
# Check pod status
kubectl describe pod <pod-name>

# Check logs
kubectl logs <pod-name>

# Delete and recreate
kubectl delete pod <pod-name>
```

**Problem: External IP stuck in <pending>**
```powershell
# Wait longer (can take 5-10 minutes)
kubectl get services -w

# Check load balancer events
kubectl describe service frontend-service
```

**Problem: Cannot connect to cluster**
```powershell
# Re-authenticate
az aks get-credentials --resource-group todo-app-rg --name todo-app-cluster --overwrite-existing

# Test connection
kubectl get nodes
```

### MongoDB Connection Issues

**Problem: Backend can't connect to MongoDB**
- Check MongoDB service is running: `kubectl get service mongodb-service`
- Verify MONGO_URI in backend deployment
- Check MongoDB pod logs: `kubectl logs <mongodb-pod-name>`

---

## 💰 Azure Cost Management

**Important:** AKS clusters incur costs!

**Estimated Costs:**
- 2 x B2s nodes: ~$30-40/month
- Load Balancers: ~$20/month
- **Total: ~$50-60/month**

**To Stop Cluster (saves money):**
```powershell
# Stop cluster
az aks stop --name todo-app-cluster --resource-group todo-app-rg

# Start cluster when needed
az aks start --name todo-app-cluster --resource-group todo-app-rg
```

**To Delete Everything:**
```powershell
# Delete resource group (deletes everything)
az group delete --name todo-app-rg --yes --no-wait
```

---

## 📚 Additional Resources

**Docker:**
- Official Docs: https://docs.docker.com/
- Docker Hub: https://hub.docker.com/

**Kubernetes:**
- Official Docs: https://kubernetes.io/docs/
- kubectl Cheat Sheet: https://kubernetes.io/docs/reference/kubectl/cheatsheet/

**Azure:**
- AKS Docs: https://docs.microsoft.com/azure/aks/
- Azure CLI Docs: https://docs.microsoft.com/cli/azure/

**Git:**
- Git Cheat Sheet: https://education.github.com/git-cheat-sheet-education.pdf
- GitHub Docs: https://docs.github.com/

---

## 🎓 Exam Scoring Breakdown

| Task | Component | Marks |
|------|-----------|-------|
| **Task 1** | Local app running | 2 |
| | Dockerfiles created | 3 |
| | Docker build & run | 3 |
| | Push to Docker Hub | 2 |
| **Task 2** | Create AKS cluster | 3 |
| | Deploy to AKS | 4 |
| | Public IP exposure | 3 |
| **Task 3** | Create GitHub repo | 1 |
| | Add project files | 2 |
| | Git commands usage | 2 |
| **Total** | | **25** |

---

## ✅ Pre-Submission Checklist

- [ ] Application runs locally without errors
- [ ] Dockerfiles created for backend and frontend
- [ ] Docker images built successfully
- [ ] Application runs in Docker containers
- [ ] Images pushed to Docker Hub
- [ ] AKS cluster created on Azure
- [ ] Application deployed to AKS
- [ ] Application accessible via public IP
- [ ] GitHub repository created
- [ ] All files pushed to GitHub
- [ ] Git commands demonstrated (add, commit, push, pull)
- [ ] All required screenshots captured
- [ ] All links documented
- [ ] Word/PDF document prepared with screenshots

---

## 📧 Support

If you encounter any issues during deployment:
1. Check the troubleshooting section
2. Review Azure/Docker/Kubernetes logs
3. Verify all configuration files
4. Ensure all commands were executed in correct order

**Good luck with your exam! 🚀**
