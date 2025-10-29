# 🚀 Quick Start Guide - Docker Commands

## Step-by-Step Docker Deployment

### 1. Build Docker Images

```powershell
# Navigate to project root
cd "d:\DevOps lab exam\simple-todo-app"

# Build backend image
docker build -t todo-backend:latest ./backend

# Build frontend image
docker build -t todo-frontend:latest ./frontend
```

### 2. Test with Docker Compose

```powershell
# Start all containers (MongoDB, Backend, Frontend)
docker-compose up -d

# View logs
docker-compose logs -f

# Check running containers
docker ps

# Test application
# Frontend: http://localhost:8080
# Backend: http://localhost:5000/tasks

# Stop containers
docker-compose down
```

### 3. Push to Docker Hub

```powershell
# Login to Docker Hub
docker login
# Username: <your-username>
# Password: <your-password>

# Tag images (replace YOUR_USERNAME)
docker tag todo-backend:latest YOUR_USERNAME/todo-backend:latest
docker tag todo-frontend:latest YOUR_USERNAME/todo-frontend:latest

# Push images
docker push YOUR_USERNAME/todo-backend:latest
docker push YOUR_USERNAME/todo-frontend:latest

# Verify on Docker Hub
# Visit: https://hub.docker.com/r/YOUR_USERNAME/
```

---

## 📋 Kubernetes Deployment Commands

### 1. Connect to AKS Cluster

```powershell
# Login to Azure
az login

# Get cluster credentials
az aks get-credentials --resource-group todo-app-rg --name todo-app-cluster

# Verify connection
kubectl get nodes
```

### 2. Update Kubernetes Files

**IMPORTANT:** Edit these files first:
- `k8s/backend-deployment.yaml` - Replace `<YOUR_DOCKERHUB_USERNAME>` with your Docker Hub username
- `k8s/frontend-deployment.yaml` - Replace `<YOUR_DOCKERHUB_USERNAME>` with your Docker Hub username

### 3. Deploy to Kubernetes

```powershell
# Navigate to project root
cd "d:\DevOps lab exam\simple-todo-app"

# Deploy MongoDB
kubectl apply -f k8s/mongodb-deployment.yaml

# Wait 30 seconds, then deploy backend
kubectl apply -f k8s/backend-deployment.yaml

# Wait 30 seconds, then deploy frontend
kubectl apply -f k8s/frontend-deployment.yaml

# Check status
kubectl get pods
kubectl get services
```

### 4. Get External IPs

```powershell
# Monitor until EXTERNAL-IP appears (takes 2-5 minutes)
kubectl get services -w

# Press Ctrl+C when you see IPs

# Note the external IPs:
# - backend-service: <BACKEND_IP>:5000
# - frontend-service: <FRONTEND_IP>
```

### 5. Update Frontend with Backend IP

1. Edit `frontend/index.html`
2. Change API_URL to: `http://<BACKEND_EXTERNAL_IP>:5000`
3. Rebuild and push:
```powershell
docker build -t YOUR_USERNAME/todo-frontend:latest ./frontend
docker push YOUR_USERNAME/todo-frontend:latest
kubectl rollout restart deployment frontend-deployment
```

### 6. Access Your App

Open in browser: `http://<FRONTEND_EXTERNAL_IP>`

---

## 🐙 GitHub Commands

```powershell
# Navigate to project
cd "d:\DevOps lab exam\simple-todo-app"

# Initialize Git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Todo app with Docker and K8s"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/simple-todo-app-devops.git

# Push to GitHub
git push -u origin main

# If main doesn't work, try:
git branch -M main
git push -u origin main
```

---

## 🔍 Useful Commands

### Docker
```powershell
docker ps                          # List running containers
docker images                      # List images
docker logs <container-id>         # View logs
docker exec -it <container-id> sh  # Enter container
docker-compose down -v             # Remove containers and volumes
```

### Kubernetes
```powershell
kubectl get all                    # List all resources
kubectl describe pod <pod-name>    # Pod details
kubectl logs <pod-name>            # View logs
kubectl delete pod <pod-name>      # Delete pod
kubectl get services               # List services with IPs
```

### Git
```powershell
git status                         # Check status
git log --oneline                  # View commits
git diff                           # View changes
git pull                           # Pull latest
```

---

## 📸 Screenshots Needed

### Docker (13 screenshots)
1. npm start - local app running
2. Frontend UI working locally
3. check-db.js output
4. Dockerfile (backend)
5. Dockerfile (frontend)
6. docker-compose.yml
7. docker-compose up
8. docker ps
9. App on localhost:8080
10. docker login
11. docker build
12. docker push
13. Docker Hub repository

### Kubernetes (10 screenshots)
14. AKS cluster creation
15. Resource group
16. Cluster running status
17. kubectl get nodes
18. kubectl apply
19. kubectl get pods
20. kubectl get services (with IPs)
21. App on external IP
22. Tasks working on deployed app
23. Backend API response

### GitHub (5 screenshots)
24. Repository creation
25. Files uploaded
26. Git commands
27. git log
28. Recent commits

---

## ⚡ Quick Troubleshooting

**Docker not starting?**
```powershell
docker-compose down
docker-compose up --build
```

**Kubernetes pod failing?**
```powershell
kubectl describe pod <pod-name>
kubectl logs <pod-name>
```

**Can't connect to AKS?**
```powershell
az aks get-credentials --resource-group todo-app-rg --name todo-app-cluster --overwrite-existing
```

**External IP pending?**
- Wait 5-10 minutes
- Run: `kubectl get services -w`

---

## 📦 Submission Format

Create a Word/PDF document with:

1. **Cover Page**
   - Your name, roll number
   - Project title
   - Date

2. **Links Section**
   ```
   GitHub: https://github.com/YOUR_USERNAME/simple-todo-app-devops
   Docker Hub Backend: https://hub.docker.com/r/YOUR_USERNAME/todo-backend
   Docker Hub Frontend: https://hub.docker.com/r/YOUR_USERNAME/todo-frontend
   Azure App: http://<EXTERNAL_IP>
   ```

3. **Task 1: Dockerization** (with 13 screenshots)

4. **Task 2: Azure Kubernetes** (with 10 screenshots)

5. **Task 3: GitHub** (with 5 screenshots)

6. **Conclusion**

---

**Good Luck! 🎓**
