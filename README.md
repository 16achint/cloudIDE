# CloudIDE - Kubernetes-Powered Cloud Development Environment

A full-stack cloud-based IDE that dynamically creates isolated development environments using Kubernetes containers. Each project gets its own containerized workspace with real-time collaboration capabilities.

## 🚀 Features

### Core Functionality

-   **Dynamic Container Creation**: Automatically provisions Kubernetes pods for each project
-   **Isolated Development Environments**: Each project runs in its own container namespace
-   **Real-time Code Editing**: WebSocket-based collaborative editing
-   **Terminal Access**: Full terminal access within containerized environments
-   **File Management**: Upload, download, and manage project files
-   **Multi-language Support**: Supports Node.js, Python, and other development stacks

### Infrastructure

-   **Kubernetes Orchestration**: Automated deployment, service, and ingress management
-   **Docker Containerization**: Custom runner images with pre-installed development tools
-   **AWS S3 Integration**: Project file storage and synchronization
-   **MongoDB Database**: User and project metadata storage
-   **JWT Authentication**: Secure user authentication and authorization

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   Kubernetes    │
│   (React.js)    │◄──►│   (Node.js)     │◄──►│   Cluster       │
│                 │    │                 │    │                 │
│ • Code Editor   │    │ • Authentication│    │ • Dynamic Pods  │
│ • Terminal UI   │    │ • Project CRUD  │    │ • Auto-scaling  │
│ • File Explorer │    │ • WebSocket     │    │ • Load Balancing│
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │
                       ┌─────────────────┐
                       │   MongoDB       │
                       │   Database      │
                       │                 │
                       │ • Users         │
                       │ • Projects      │
                       │ • Sessions      │
                       └─────────────────┘
```

## 🛠️ Technology Stack

### Frontend

-   **React.js** - User interface framework
-   **Vite** - Build tool and development server
-   **Socket.io Client** - Real-time communication
-   **Monaco Editor** - Code editing component

### Backend

-   **Node.js** - Runtime environment
-   **Express.js** - Web application framework
-   **Socket.io** - Real-time bidirectional communication
-   **Mongoose** - MongoDB object modeling
-   **JWT** - JSON Web Token authentication

### Infrastructure

-   **Kubernetes** - Container orchestration
-   **Docker** - Containerization platform
-   **AWS S3** - File storage
-   **MongoDB Atlas** - Cloud database
-   **Nginx Ingress** - Load balancing and routing

## 📋 Prerequisites

-   **Node.js** (v18+)
-   **Kubernetes Cluster** (minikube, GKE, EKS, or AKS)
-   **kubectl** configured with cluster access
-   **Docker** for building custom images
-   **MongoDB** instance or MongoDB Atlas
-   **AWS S3** bucket for file storage

## ⚡ Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/16achint/cloudIDE.git
cd cloudIDE
```

### 2. Backend Setup

```bash
cd Backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your configurations
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

### 4. Kubernetes Setup

```bash
# Create AWS credentials secret
kubectl create secret generic aws-credentials \
  --from-literal=access-key-id=YOUR_ACCESS_KEY \
  --from-literal=secret-access-key=YOUR_SECRET_KEY

# Verify Kubernetes cluster
kubectl get nodes
```

### 5. Start Development Servers

```bash
# Terminal 1 - Backend
cd Backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## 🔧 Configuration

### Environment Variables (.env)

```bash
# Database
MONGO_DB=mongodb+srv://user:pass@cluster.mongodb.net/cloudide

# Server
PORT=3002
JWT_SECRET=your-jwt-secret

# AWS S3
S3_BUCKET=your-s3-bucket
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
S3_ENDPOINT=https://s3.region.amazonaws.com
```

### Kubernetes Configuration

The system automatically creates these resources for each project:

-   **Deployment**: Container orchestration
-   **Service**: Internal networking
-   **Ingress**: External access routing

## 🚀 Deployment

### Production Deployment

1. **Build Frontend**

    ```bash
    cd frontend
    npm run build
    ```

2. **Deploy to Kubernetes**

    ```bash
    # Apply backend deployment
    kubectl apply -f k8s/backend/

    # Apply frontend deployment
    kubectl apply -f k8s/frontend/
    ```

3. **Configure Ingress**
    ```bash
    # Install nginx ingress controller
    kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.2/deploy/static/provider/cloud/deploy.yaml
    ```

## 🔒 Security Features

-   **JWT Authentication**: Secure user sessions
-   **Kubernetes Secrets**: Encrypted credential storage
-   **Network Policies**: Container isolation
-   **RBAC**: Role-based access control
-   **Input Validation**: Request sanitization

## 📊 Monitoring & Scaling

### Container Metrics

-   CPU and memory usage monitoring
-   Auto-scaling based on demand
-   Health checks and restart policies

### Resource Management

```yaml
resources:
    requests:
        cpu: "1"
        memory: "1Gi"
    limits:
        cpu: "2"
        memory: "2Gi"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📁 Project Structure

```
cloudIDE/
├── Backend/
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   │   └── orchestrator.service.js  # K8s orchestration
│   │   ├── middleware/      # Authentication & validation
│   │   └── app.js          # Express application
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/          # Application pages
│   │   ├── hooks/          # Custom React hooks
│   │   └── context/        # React context providers
│   └── package.json
└── README.md
```

## 🐛 Troubleshooting

### Common Issues

**Kubernetes Connection Failed**

```bash
# Check cluster connectivity
kubectl cluster-info

# Verify node status
kubectl get nodes
```

**Container Creation Timeout**

```bash
# Check pod status
kubectl get pods -n default

# View pod logs
kubectl logs <pod-name>
```

**AWS S3 Access Denied**

```bash
# Verify AWS credentials
kubectl get secret aws-credentials -o yaml

# Test S3 access
aws s3 ls s3://your-bucket-name
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Achint Jain** - [@16achint](https://github.com/16achint)

## 🙏 Acknowledgments

-   Kubernetes community for excellent orchestration tools
-   React team for the powerful frontend framework
-   MongoDB for reliable data storage
-   AWS for cloud infrastructure services

---

**🌟 Star this repository if you find it helpful!**
