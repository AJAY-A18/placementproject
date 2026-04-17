# 🐳 Docker Commands Reference

## Essential Docker Commands for This Project

### 1. **Docker Compose - Down (Stop & Remove)**
```bash
docker compose down
```
- Stops all containers
- Removes containers (but keeps images & volumes)
- Useful before rebuilding
- Usually run **FIRST** before rebuilding

---

### 2. **Docker Compose - Build**
```bash
docker compose build
```
- Builds/rebuilds all Docker images from Dockerfiles
- Rebuilds from scratch based on code changes
- Does NOT start containers
- Use when you make code changes to backend/frontend

---

### 3. **Docker Compose - Up (Start & Run)**
```bash
docker compose up -d
```
- Starts all containers in detached mode (background)
- `-d` = detached (runs in background)
- Without `-d` = runs in foreground (shows logs)

---

### 4. **Docker Compose - Restart**
```bash
docker compose restart
```
- Restarts all running containers
- Useful when you update environment variables
- Quicker than down + up

---

## 🔄 **Complete Rebuild Workflow (When Things Break)**

### Option A: Full Clean Rebuild (Recommended)
```bash
docker compose down              # Stop and remove containers
docker compose build             # Build fresh images
docker compose up -d             # Start everything
```

### Option B: Quick Restart (For environment variable changes)
```bash
docker compose restart
```

### Option C: View What's Running
```bash
docker compose ps
```

---

## 📋 **What Each Step Does**

| Command | Action | When to Use |
|---------|--------|------------|
| `docker compose down` | Stop & remove containers | Before major rebuild |
| `docker compose build` | Build images from Dockerfiles | After code changes |
| `docker compose up -d` | Start all containers | Initial startup |
| `docker compose restart` | Restart containers | Environment changes |
| `docker compose ps` | Show status | Check what's running |
| `docker compose logs` | View container logs | Debugging errors |

---

## 🚀 **Quick Start Sequence (What You Need Now)**

To use OpenAI API features, configure your API key in your environment first.

```bash

# Go to project directory
cd "d:\TCE MATERIALS\SEM 6\project2\Real-Time-Collaborative-Code-Editor"

# Option 1: Full Rebuild
docker compose down
docker compose build
docker compose up -d

# Option 2: Just Restart (if you only changed .env)
docker compose restart
```

---

## 📊 **Container Status Commands**

### Check if all containers are running:
```bash
docker compose ps
```

### View logs from all containers:
```bash
docker compose logs
```

### View logs from specific container:
```bash
docker logs express-backend --tail 50
```

### View real-time logs:
```bash
docker compose logs -f
```

---

## ⚡ **Common Scenarios**

### Scenario 1: Updated code files
```bash
docker compose down
docker compose build
docker compose up -d
```

### Scenario 2: Updated environment variables (.env)
```bash
docker compose restart
```

### Scenario 3: Want to see live logs
```bash
docker compose up                    # (without -d, shows logs in real-time)
```

### Scenario 4: Want to stop everything
```bash
docker compose down
```

### Scenario 5: Just check status
```bash
docker compose ps
```

---

## 🔑 **Key Points**

1. **`.env` file** - Stores environment variables including API keys
2. **`docker-compose.yml`** - Describes all services and how they connect
3. **`Dockerfile`** - Inside each app folder, defines how to build that service
4. **Container** - Running instance of an image
5. **Image** - Built from Dockerfile, used to create containers

---

## 📍 **File Locations**

```
Project Root/
├── .env                          ← Environment variables
├── docker-compose.yml            ← Docker configuration
├── apps/
│   ├── express-server/
│   │   └── Dockerfile           ← Backend image definition
│   ├── frontend/
│   │   └── Dockerfile           ← Frontend image definition
│   ├── websocket-server/         ← Uses node:18-alpine
│   └── worker/
│       └── Dockerfile           ← Worker image definition
```

---

## ✅ **Your Current Status**

- ✅ All containers running
- ✅ API key set in PowerShell environment
- ✅ OpenAI API is working (but quota hit)
- ⏳ Waiting for you to fix OpenAI billing

**Next: Fix OpenAI billing, then AI features will work!**
