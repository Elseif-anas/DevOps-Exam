# DevOps Lab Exam Submission Template

**Student Name:** [Your Name]  
**Roll Number:** [Your Roll Number]  
**Date:** October 29, 2025  
**Project:** Simple Todo List - Full Stack Application  

---

## 📦 Submission Links

### GitHub Repository
**URL:** `https://github.com/[YOUR_USERNAME]/simple-todo-app-devops`

### Docker Hub Images
**Backend Image:** `https://hub.docker.com/r/[YOUR_USERNAME]/todo-backend`  
**Frontend Image:** `https://hub.docker.com/r/[YOUR_USERNAME]/todo-frontend`

### Azure Deployment
**Frontend URL:** `http://[FRONTEND_EXTERNAL_IP]`  
**Backend API:** `http://[BACKEND_EXTERNAL_IP]:5000`  
**Sample API Endpoint:** `http://[BACKEND_EXTERNAL_IP]:5000/tasks`

---

## Task 1: Dockerization & Local Deployment (10 Marks)

### 1.1 Application Running Locally (2 Marks)

**Screenshot 1: Backend Server Running**
[Paste screenshot showing: npm start with output "Server is running" and "MongoDB connected"]

**Screenshot 2: Frontend UI Working Locally**
[Paste screenshot showing: Browser with frontend UI at localhost, tasks visible]

**Screenshot 3: Database Verification**
[Paste screenshot showing: node check-db.js output with database and tasks]

**Description:**
The application was successfully set up locally with:
- Node.js backend running on port 5000
- MongoDB database connected
- Frontend accessible via browser
- All CRUD operations working correctly

---

### 1.2 Dockerfiles Created (3 Marks)

**Screenshot 4: Backend Dockerfile**
[Paste screenshot showing: backend/Dockerfile content]

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
ENV NODE_ENV=production
CMD ["node", "server.js"]
```

**Screenshot 5: Frontend Dockerfile**
[Paste screenshot showing: frontend/Dockerfile content]

```dockerfile
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Screenshot 6: docker-compose.yml**
[Paste screenshot showing: docker-compose.yml content]

```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:7.0
    ports: ["27017:27017"]
  backend:
    build: ./backend
    ports: ["5000:5000"]
  frontend:
    build: ./frontend
    ports: ["8080:80"]
```

**Description:**
Created production-ready Dockerfiles:
- Backend: Node.js Alpine image with Express app
- Frontend: Nginx Alpine serving static files
- Docker Compose: Orchestrating all 3 services

---

### 1.3 Build and Run Docker Containers (3 Marks)

**Screenshot 7: docker-compose up Command**
[Paste screenshot showing: docker-compose up --build output]

**Screenshot 8: Running Containers**
[Paste screenshot showing: docker ps output with 3 containers]

```
CONTAINER ID   IMAGE                  STATUS         PORTS
abc123...      mongodb                Up 2 minutes   27017->27017
def456...      todo-backend           Up 2 minutes   5000->5000
ghi789...      todo-frontend          Up 2 minutes   8080->80
```

**Screenshot 9: Application on localhost:8080**
[Paste screenshot showing: Browser with app running on localhost:8080]

**Screenshot 10: Backend API Response**
[Paste screenshot showing: Browser/Postman showing API response from localhost:5000/tasks]

**Description:**
Successfully containerized the application:
- Built all Docker images
- Started 3 containers (MongoDB, Backend, Frontend)
- Verified connectivity between containers
- Tested full functionality in Docker environment

---

### 1.4 Push Images to Docker Hub (2 Marks)

**Screenshot 11: Docker Login**
[Paste screenshot showing: docker login success]

**Screenshot 12: Docker Build Commands**
[Paste screenshot showing: docker build commands for backend and frontend]

```bash
docker build -t [YOUR_USERNAME]/todo-backend:latest ./backend
docker build -t [YOUR_USERNAME]/todo-frontend:latest ./frontend
```

**Screenshot 13: Docker Push Commands**
[Paste screenshot showing: docker push with upload progress]

```bash
docker push [YOUR_USERNAME]/todo-backend:latest
docker push [YOUR_USERNAME]/todo-frontend:latest
```

**Screenshot 14: Docker Hub Repository**
[Paste screenshot showing: Docker Hub page with both images]

**Description:**
Images successfully published to Docker Hub:
- Backend image: [YOUR_USERNAME]/todo-backend:latest
- Frontend image: [YOUR_USERNAME]/todo-frontend:latest
- Both images publicly accessible
- Ready for Kubernetes deployment

---

## Task 2: Azure Kubernetes Service Deployment (10 Marks)

### 2.1 Create AKS Cluster (3 Marks)

**Screenshot 15: AKS Cluster Creation**
[Paste screenshot showing: Azure Portal - Creating Kubernetes cluster]

**Screenshot 16: Resource Group**
[Paste screenshot showing: Azure Portal - Resource group with AKS cluster]

**Screenshot 17: Cluster Running Status**
[Paste screenshot showing: AKS cluster overview showing "Running" status]

**Cluster Details:**
- **Name:** todo-app-cluster
- **Resource Group:** todo-app-rg
- **Region:** East US
- **Node Count:** 2
- **Node Size:** Standard_B2s
- **Kubernetes Version:** 1.28.x

**Description:**
Successfully created AKS cluster:
- Used Azure Portal for cluster creation
- Configured with 2 worker nodes
- Cluster in Running state
- Connected via Azure CLI and kubectl

---

### 2.2 Deploy Application to AKS (4 Marks)

**Screenshot 18: kubectl get nodes**
[Paste screenshot showing: kubectl get nodes output with 2 nodes]

```
NAME                                STATUS   ROLES   AGE
aks-nodepool1-12345678-vmss000000   Ready    agent   5m
aks-nodepool1-12345678-vmss000001   Ready    agent   5m
```

**Screenshot 19: kubectl apply Commands**
[Paste screenshot showing: kubectl apply for all deployments]

```bash
kubectl apply -f k8s/mongodb-deployment.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
```

**Screenshot 20: All Pods Running**
[Paste screenshot showing: kubectl get pods - all pods in Running state]

```
NAME                                   READY   STATUS    RESTARTS
mongodb-deployment-xxxxx               1/1     Running   0
backend-deployment-xxxxx               1/1     Running   0
backend-deployment-yyyyy               1/1     Running   0
frontend-deployment-xxxxx              1/1     Running   0
frontend-deployment-yyyyy              1/1     Running   0
```

**Screenshot 21: Services with External IPs**
[Paste screenshot showing: kubectl get services with EXTERNAL-IP assigned]

```
NAME                TYPE           EXTERNAL-IP      PORT(S)
mongodb-service     ClusterIP      None             27017/TCP
backend-service     LoadBalancer   20.25.123.45     5000:30xxx/TCP
frontend-service    LoadBalancer   20.25.123.46     80:30xxx/TCP
```

**Description:**
Application deployed to Kubernetes:
- MongoDB: 1 pod running
- Backend: 2 replicas running
- Frontend: 2 replicas running
- All pods healthy and communicating
- Services configured with LoadBalancers

---

### 2.3 Public IP Access (3 Marks)

**Screenshot 22: Frontend Application on External IP**
[Paste screenshot showing: Browser with app running on Azure external IP]

**URL:** `http://[FRONTEND_EXTERNAL_IP]`

**Screenshot 23: Tasks Management in Deployed App**
[Paste screenshot showing: Adding, editing, completing, and deleting tasks]

**Screenshot 24: Backend API Response**
[Paste screenshot showing: Browser/Postman showing API response from external IP]

**URL:** `http://[BACKEND_EXTERNAL_IP]:5000/tasks`

**Description:**
Application publicly accessible:
- Frontend accessible worldwide via external IP
- Backend API responding to requests
- Full CRUD functionality working
- Database persisting data correctly
- Load balancing across replicas

**Testing Performed:**
- ✅ Create new tasks
- ✅ View all tasks
- ✅ Edit task titles
- ✅ Mark tasks as complete
- ✅ Delete tasks
- ✅ Statistics updating correctly

---

## Task 3: GitHub Repository & Commands Usage (5 Marks)

### 3.1 Create GitHub Repository (1 Mark)

**Screenshot 25: Repository Creation**
[Paste screenshot showing: GitHub repository creation page]

**Screenshot 26: Repository Overview**
[Paste screenshot showing: GitHub repository main page]

**Repository Details:**
- **Name:** simple-todo-app-devops
- **Description:** Full-stack Todo App with Docker & Kubernetes deployment
- **Visibility:** Public
- **URL:** `https://github.com/[YOUR_USERNAME]/simple-todo-app-devops`

---

### 3.2 Add Project Files (2 Marks)

**Screenshot 27: Git Commands - Add & Commit**
[Paste screenshot showing: git add, git commit commands]

```bash
git init
git add .
git commit -m "Initial commit: Full-stack Todo app with Docker and K8s"
git remote add origin https://github.com/[YOUR_USERNAME]/simple-todo-app-devops.git
git push -u origin main
```

**Screenshot 28: Repository with All Files**
[Paste screenshot showing: GitHub showing all project files]

**Files Uploaded:**
- ✅ backend/ (server.js, Dockerfile, package.json)
- ✅ frontend/ (index.html, Dockerfile, nginx.conf)
- ✅ k8s/ (all YAML deployment files)
- ✅ docker-compose.yml
- ✅ README.md
- ✅ DEPLOYMENT-GUIDE.md
- ✅ QUICK-START.md

---

### 3.3 Git Commands Usage (2 Marks)

**Screenshot 29: Git Commands Execution**
[Paste screenshot showing: Various git commands]

```bash
git status
git add README.md
git commit -m "docs: Update deployment links"
git push origin main
git pull origin main
```

**Screenshot 30: git log Output**
[Paste screenshot showing: git log --oneline]

```
abc123 docs: Update deployment links
def456 feat: Add Kubernetes configurations
ghi789 feat: Add Docker configurations
jkl012 Initial commit: Full-stack Todo app
```

**Screenshot 31: GitHub Commits History**
[Paste screenshot showing: GitHub repository commits page]

**Git Commands Demonstrated:**
- ✅ `git init` - Initialize repository
- ✅ `git add` - Stage files
- ✅ `git commit` - Commit changes
- ✅ `git push` - Push to remote
- ✅ `git pull` - Pull from remote
- ✅ `git status` - Check status
- ✅ `git log` - View history
- ✅ `git remote` - Manage remotes

---

## Summary & Conclusion

### Project Completion Status

| Task | Component | Status | Marks |
|------|-----------|--------|-------|
| Task 1 | Local app running | ✅ Complete | 2/2 |
| | Dockerfiles created | ✅ Complete | 3/3 |
| | Docker build & run | ✅ Complete | 3/3 |
| | Push to Docker Hub | ✅ Complete | 2/2 |
| Task 2 | Create AKS cluster | ✅ Complete | 3/3 |
| | Deploy to AKS | ✅ Complete | 4/4 |
| | Public IP exposure | ✅ Complete | 3/3 |
| Task 3 | Create GitHub repo | ✅ Complete | 1/1 |
| | Add project files | ✅ Complete | 2/2 |
| | Git commands usage | ✅ Complete | 2/2 |
| **Total** | | | **25/25** |

### Technologies Used

**Development:**
- Frontend: HTML5, CSS3, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB

**DevOps:**
- Containerization: Docker, Docker Compose
- Orchestration: Kubernetes
- Cloud: Microsoft Azure (AKS)
- Version Control: Git, GitHub
- CI/CD Ready: YAML configurations prepared

### Key Achievements

1. ✅ Built a complete full-stack web application
2. ✅ Successfully containerized all components
3. ✅ Published images to Docker Hub
4. ✅ Deployed to Azure Kubernetes Service
5. ✅ Exposed application with public IP
6. ✅ Implemented complete version control
7. ✅ Created comprehensive documentation

### Challenges Faced & Solutions

**Challenge 1:** MongoDB connectivity in Docker
- **Solution:** Configured proper networking in docker-compose

**Challenge 2:** External IP taking time in AKS
- **Solution:** Waited 5-10 minutes for Azure to provision LoadBalancer

**Challenge 3:** CORS issues between frontend and backend
- **Solution:** Configured CORS middleware in Express server

### Learning Outcomes

- Mastered Docker containerization for multi-tier applications
- Gained hands-on experience with Kubernetes orchestration
- Learned Azure cloud deployment procedures
- Improved Git version control skills
- Enhanced understanding of DevOps practices

### Future Enhancements

- Implement CI/CD pipeline with GitHub Actions
- Add monitoring with Prometheus & Grafana
- Implement horizontal pod autoscaling
- Add SSL/TLS certificates for HTTPS
- Integrate authentication and user management

---

## Declaration

I hereby declare that this project is my original work and has been completed as per the requirements of the DevOps Lab Exam. All screenshots and links provided are authentic and from my own deployment.

**Student Signature:** ________________  
**Date:** October 29, 2025

---

## Appendix

### Command Reference

**Docker Commands Used:**
```bash
docker build -t <image-name> .
docker push <username>/<image-name>
docker-compose up -d
docker ps
docker logs <container-id>
```

**Kubernetes Commands Used:**
```bash
kubectl apply -f <file>
kubectl get nodes
kubectl get pods
kubectl get services
kubectl logs <pod-name>
kubectl describe pod <pod-name>
```

**Git Commands Used:**
```bash
git init
git add .
git commit -m "message"
git push origin main
git pull origin main
git log --oneline
```

**Azure CLI Commands Used:**
```bash
az login
az aks create
az aks get-credentials
```

---

**End of Submission**
