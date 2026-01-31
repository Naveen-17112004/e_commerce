# Commands Reference

## 📋 Quick Commands

### Backend Commands

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start development server
npm run dev

# Stop server (Ctrl + C)

# Install specific package
npm install <package-name>

# View installed packages
npm list

# Update .env file
# nano .env  (Linux/Mac)
# notepad .env  (Windows)
```

### Frontend Commands

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (NOT RECOMMENDED)
npm run eject

# Install specific package
npm install <package-name>
```

---

## 🗄️ MongoDB Commands

### Local MongoDB

```bash
# Start MongoDB service (Windows)
mongod

# Start MongoDB service (Mac with Homebrew)
brew services start mongodb-community

# Start MongoDB service (Linux)
sudo systemctl start mongod

# Connect to MongoDB
mongosh
# or (older version)
mongo

# Inside MongoDB shell
use commerce
db.users.find().pretty()
db.addresses.find().pretty()
db.users.deleteMany({})  # Clear users
db.addresses.deleteMany({})  # Clear addresses
exit
```

---

## 🧪 Testing Commands

### API Testing with curl

```bash
# Health check
curl http://localhost:5000/api/health

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123","phone":"9876543210"}'

# Login
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"pass123"}'

# Get user (with token)
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/auth/me
```

---

## 🔧 Utility Commands

### Kill Process by Port

```bash
# Windows (find process on port 5000)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux (find process on port 5000)
lsof -i :5000
kill -9 <PID>
```

### Clear npm Cache

```bash
npm cache clean --force
```

### Clear Browser Cache & Storage

```javascript
// In DevTools Console
localStorage.clear()
sessionStorage.clear()
location.reload()
```

### Check Node and npm Version

```bash
node --version
npm --version
```

---

## 📂 File Navigation

### From Project Root

```bash
# View directory structure
tree

# Navigate to backend
cd backend

# Navigate to frontend
cd frontend

# Go back one level
cd ..

# View current directory
pwd  (Mac/Linux)
cd  (Windows)
```

---

## 📝 Environment Setup

### Backend .env Template

```bash
# Create .env file
touch .env  (Mac/Linux)
# Right-click → New → File (Windows)

# Add content
PORT=5000
MONGODB_URI=mongodb://localhost:27017/commerce
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

### Update .env from Command Line

```bash
# Mac/Linux
echo "PORT=5000" > backend/.env
echo "MONGODB_URI=mongodb://localhost:27017/commerce" >> backend/.env

# Windows (PowerShell)
@"
PORT=5000
MONGODB_URI=mongodb://localhost:27017/commerce
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
"@ | Out-File -FilePath backend\.env -Encoding UTF8
```

---

## 🔍 Debugging Commands

### View Backend Logs

```bash
# Terminal output shows logs automatically
# For file logging:
node backend/server.js > logs.txt 2>&1
```

### Check Network Requests

```javascript
// In browser console
// View all requests
console.log('Network tab')

// Check token
localStorage.getItem('token')

// Check auth header
console.log(document.headers)
```

### MongoDB Inspection

```javascript
// In mongosh
use commerce
db.users.findOne({email: "test@example.com"})
db.users.findOne({_id: ObjectId("...")})
db.addresses.find({user: ObjectId("...")})
```

---

## 🚀 Deployment Commands

### Build Frontend for Production

```bash
cd frontend
npm run build

# Output: build/ directory ready for deployment
```

### Production Environment Setup

```bash
# Backend .env for production
NODE_ENV=production
JWT_SECRET=strong_random_secret_key_here
MONGODB_URI=your_production_mongodb_uri

# Frontend
npm run build
# Deploy 'build' folder to hosting
```

---

## 📦 Package Management

### Update Packages

```bash
# Check for updates
npm outdated

# Update all packages
npm update

# Update specific package
npm update <package-name>

# Install latest version
npm install <package-name>@latest
```

### Remove Packages

```bash
npm uninstall <package-name>
npm remove <package-name>
```

### Install Globally

```bash
npm install -g nodemon
npm install -g mongodb
npm install -g @angular/cli  # Example
```

---

## 🔄 Git Commands

### Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <repository-url>
git push -u origin main
```

### Clone Repository

```bash
git clone <repository-url>
cd <project-folder>
npm install  # in both backend and frontend
```

### Common Git Commands

```bash
git status
git add .
git commit -m "Your message"
git push
git pull
git log
git branch
git checkout -b <branch-name>
git merge <branch-name>
```

---

## 📱 VS Code Extensions Useful Commands

```bash
# Install extension from command line
code --install-extension <extension-id>

# Useful extensions
code --install-extension ES7+ React/Redux/React-Native snippets
code --install-extension MongoDB for VS Code
code --install-extension Thunder Client (API testing)
code --install-extension REST Client
```

---

## 🐚 Terminal Shortcuts

### Windows PowerShell

```powershell
# Clear screen
Clear-Host  or cls

# List directory
Get-ChildItem  or ls

# Change directory
Set-Location  or cd

# Create directory
New-Item -ItemType Directory -Name <name>

# Remove file
Remove-Item <file>

# View file content
Get-Content <file>

# Edit file
notepad <file>
```

### Mac/Linux

```bash
# Clear screen
clear

# List directory
ls
ls -la  # with details

# Change directory
cd <path>

# Create directory
mkdir <name>

# Remove file
rm <file>

# Remove directory
rm -r <directory>

# View file content
cat <file>

# Edit file
nano <file>
vim <file>

# Search in files
grep -r "search term" .

# Find files
find . -name "*.js"
```

---

## 🚨 Emergency Commands

### Force Kill Node Process

```bash
# Windows
taskkill /F /IM node.exe

# Mac/Linux
killall node
```

### Force Kill Port

```bash
# Kill everything on port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### Reset Everything

```bash
# Backend reset
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend reset
cd frontend
rm -rf node_modules package-lock.json
npm install

# Database reset (in MongoDB)
use commerce
db.users.deleteMany({})
db.addresses.deleteMany({})
```

---

## 📊 Useful Aliases (Optional)

Add to `.bashrc` or `.zshrc` for quick commands:

```bash
# Backend start
alias bstart='cd backend && npm run dev'

# Frontend start
alias fstart='cd frontend && npm start'

# Both start
alias start-all='start bstart; start fstart'

# Install dependencies
alias install-all='cd backend && npm install && cd ../frontend && npm install'

# MongoDB start
alias mongo-start='mongod'

# Kill node
alias kill-node='killall node'

# Clear all
alias clean-all='rm -rf backend/node_modules backend/package-lock.json frontend/node_modules frontend/package-lock.json'
```

---

## 📞 Help Commands

```bash
# Node help
node --help

# npm help
npm help

# npm help for specific command
npm help install

# MongoDB help
mongosh --help

# View package.json scripts
npm run  # Lists all available scripts
```

---

## 🎯 Typical Development Workflow

```bash
# 1. Clone project
git clone <repo>
cd commerce

# 2. Install dependencies
cd backend && npm install
cd ../frontend && npm install

# 3. Start MongoDB
mongod

# 4. Start backend (Terminal 1)
cd backend && npm run dev

# 5. Start frontend (Terminal 2)
cd frontend && npm start

# 6. Open browser
# http://localhost:3000

# 7. Test application
# Register → Login → Add addresses → Logout

# 8. Make changes
# Edit files → Auto-reload (dev servers have hot reload)

# 9. Commit changes
git add .
git commit -m "Feature: description"
git push

# 10. Deploy (when ready)
# Build frontend
npm run build
# Deploy 'build' folder and backend to hosting
```

---

## 💡 Pro Tips

1. **Use multiple terminals**: Keep one for backend, one for frontend, one for git
2. **Use VS Code integrated terminal**: Easier to manage multiple processes
3. **Use Postman/Thunder Client**: For API testing instead of curl
4. **Monitor DevTools**: Check Network, Console, Application tabs
5. **Use MongoDB Compass**: Visual database explorer
6. **Enable auto-save in VS Code**: Settings → Auto Save
7. **Use REST Client extension**: Test API directly from `.rest` files

---

## 📚 Reference Links

- [Node.js Docs](https://nodejs.org/docs/)
- [npm Docs](https://docs.npmjs.com/)
- [Express Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [React Docs](https://react.dev/)
- [JWT Docs](https://jwt.io/)
- [Mongoose Docs](https://mongoosejs.com/)

---

**Save this file for quick reference while developing!**
