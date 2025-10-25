# 🚀 Kodikara Enterprises - Deployment Guide

## 📋 Prerequisites
- Node.js 16+ installed
- Java 17+ installed
- Maven installed
- Git installed

## 🌐 Hosting Options

### Option 1: Vercel (Frontend) + Railway (Backend) - RECOMMENDED

#### Frontend Deployment (Vercel)
1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Import your repository
   - Set build command: `npm run build`
   - Set output directory: `build`
   - Deploy!

#### Backend Deployment (Railway)
1. **Go to [railway.app](https://railway.app)**
2. **Sign up with GitHub**
3. **Create new project from GitHub repository**
4. **Add environment variables:**
   - `PORT` (auto-set by Railway)
   - `FRONTEND_URL` (your Vercel frontend URL)
5. **Deploy!**

### Option 2: Netlify (Frontend) + Heroku (Backend)

#### Frontend Deployment (Netlify)
1. **Push to GitHub**
2. **Go to [netlify.com](https://netlify.com)**
3. **Connect GitHub repository**
4. **Set build settings:**
   - Build command: `npm run build`
   - Publish directory: `build`
5. **Deploy!**

#### Backend Deployment (Heroku)
1. **Install Heroku CLI**
2. **Login to Heroku:**
   ```bash
   heroku login
   ```
3. **Create Heroku app:**
   ```bash
   heroku create kodikara-enterprises-api
   ```
4. **Add MySQL addon:**
   ```bash
   heroku addons:create cleardb:ignite
   ```
5. **Deploy:**
   ```bash
   git push heroku main
   ```

### Option 3: Docker Deployment

#### Build and run with Docker
```bash
# Build the Docker image
docker build -t kodikara-enterprises .

# Run the container
docker run -p 8080:8080 kodikara-enterprises
```

## 🔧 Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=https://your-backend-url.com
```

### Backend
```
PORT=8080
FRONTEND_URL=https://your-frontend-url.com
DATABASE_URL=jdbc:mysql://your-db-host:3306/kodikara_enterprises
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

## 📱 Testing Your Deployment

1. **Frontend:** Visit your Vercel/Netlify URL
2. **Backend API:** Test endpoints:
   - `GET /api/categories`
   - `GET /api/products`
   - `GET /api/products/category/1`

## 🛠️ Troubleshooting

### Common Issues:
1. **CORS errors:** Update `FRONTEND_URL` in backend
2. **Database connection:** Check database credentials
3. **Build failures:** Ensure all dependencies are installed

### Logs:
- **Vercel:** Check deployment logs in dashboard
- **Railway:** Check logs in Railway dashboard
- **Heroku:** `heroku logs --tail`

## 🎯 Next Steps After Deployment

1. **Set up custom domain** (optional)
2. **Configure SSL certificates** (automatic on Vercel/Netlify)
3. **Set up monitoring** (optional)
4. **Configure backups** for database

## 📞 Support

If you encounter any issues during deployment, check:
1. Build logs for errors
2. Environment variables are set correctly
3. Database connection is working
4. CORS configuration matches your frontend URL
