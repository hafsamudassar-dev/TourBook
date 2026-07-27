# 🚀 Deployment Guide - Tour Booking System

## Deployment Options

### Option 1: Vercel (Recommended)

#### Prerequisites
- Vercel account
- MongoDB Atlas account (for production database)

#### Steps

1. **Prepare MongoDB Atlas**
   ```bash
   # Create a MongoDB Atlas cluster
   # Get connection string: mongodb+srv://username:password@cluster.mongodb.net/
   # Whitelist all IPs (0.0.0.0/0) for Vercel
   ```

2. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

3. **Deploy**
   ```bash
   cd /app
   vercel
   ```

4. **Configure Environment Variables in Vercel Dashboard**
   ```
   MONGO_URL=mongodb+srv://your-atlas-connection-string
   DB_NAME=tour_booking_db
   JWT_SECRET=your_super_secret_key_change_this
   JWT_EXPIRE=7d
   NODE_ENV=production
   ```

5. **Seed Production Database**
   ```bash
   # Set MONGO_URL environment variable to your Atlas connection
   cd backend
   MONGO_URL=your_atlas_url npm run seed
   ```

### Option 2: Traditional Hosting (VPS/Cloud)

#### Deploy on Ubuntu Server

1. **Install Dependencies**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js 18+
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   
   # Install MongoDB
   sudo apt install -y mongodb
   sudo systemctl start mongodb
   sudo systemctl enable mongodb
   
   # Install PM2 for process management
   sudo npm install -g pm2
   ```

2. **Clone Project**
   ```bash
   git clone <your-repo>
   cd tour-booking-system
   ```

3. **Setup Backend**
   ```bash
   cd backend
   npm install
   
   # Configure .env file
   nano .env
   # Set production values
   
   # Seed database
   npm run seed
   
   # Start with PM2
   pm2 start server.js --name tour-backend
   pm2 save
   pm2 startup
   ```

4. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   
   # Build for production
   npm run build
   
   # Serve with nginx or serve
   npm install -g serve
   pm2 start "serve -s dist -l 3001" --name tour-frontend
   ```

5. **Configure Nginx (Optional)**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       # Frontend
       location / {
           proxy_pass http://localhost:3001;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
       
       # Backend API
       location /api {
           proxy_pass http://localhost:5001;
           proxy_http_version 1.1;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header Host $http_host;
       }
   }
   ```

### Option 3: Docker Deployment

1. **Create Dockerfile for Backend**
   ```dockerfile
   # /app/backend/Dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install --production
   COPY . .
   EXPOSE 5001
   CMD ["node", "server.js"]
   ```

2. **Create Dockerfile for Frontend**
   ```dockerfile
   # /app/frontend/Dockerfile
   FROM node:18-alpine as build
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build
   
   FROM nginx:alpine
   COPY --from=build /app/dist /usr/share/nginx/html
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

3. **Create docker-compose.yml**
   ```yaml
   version: '3.8'
   services:
     mongodb:
       image: mongo:latest
       ports:
         - "27017:27017"
       volumes:
         - mongo-data:/data/db
     
     backend:
       build: ./backend
       ports:
         - "5001:5001"
       environment:
         - MONGO_URL=mongodb://mongodb:27017
         - DB_NAME=tour_booking_db
         - JWT_SECRET=your_secret_key
       depends_on:
         - mongodb
     
     frontend:
       build: ./frontend
       ports:
         - "80:80"
       depends_on:
         - backend
   
   volumes:
     mongo-data:
   ```

4. **Deploy**
   ```bash
   docker-compose up -d
   ```

## Environment Variables Reference

### Backend (.env)
```env
# Server
PORT=5001
NODE_ENV=production

# Database
MONGO_URL=mongodb://localhost:27017
DB_NAME=tour_booking_db

# JWT
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters
JWT_EXPIRE=7d
```

### Frontend (if needed)
```env
VITE_API_URL=/api
```

## Post-Deployment Checklist

- [ ] Database seeded with initial data
- [ ] Environment variables configured
- [ ] Admin account accessible
- [ ] API endpoints responding
- [ ] Frontend loads correctly
- [ ] Login/Register working
- [ ] Tour browsing functional
- [ ] Booking flow complete
- [ ] PDF generation working
- [ ] Admin dashboard accessible
- [ ] SSL certificate installed (HTTPS)
- [ ] Database backups configured

## Monitoring & Maintenance

### Check Application Health
```bash
# Backend health
curl https://your-domain.com/api/health

# Check logs (PM2)
pm2 logs tour-backend
pm2 logs tour-frontend

# Check status
pm2 status
```

### Database Backup
```bash
# Backup MongoDB
mongodump --uri="your_mongo_url" --out=/backup/$(date +%Y%m%d)

# Restore MongoDB
mongorestore --uri="your_mongo_url" /backup/20250101
```

### Update Application
```bash
# Pull latest code
git pull origin main

# Update backend
cd backend
npm install
pm2 restart tour-backend

# Update frontend
cd ../frontend
npm install
npm run build
pm2 restart tour-frontend
```

## Troubleshooting

### Backend Issues
- Check MongoDB connection
- Verify environment variables
- Check server logs: `pm2 logs tour-backend`
- Ensure port 5001 is open

### Frontend Issues
- Rebuild: `npm run build`
- Check API proxy configuration in vite.config.js
- Verify backend URL is correct

### Database Issues
- Check MongoDB is running
- Verify connection string
- Check database permissions
- Ensure IP whitelist (MongoDB Atlas)

## Security Recommendations

1. **Change Default Secrets**
   - Update JWT_SECRET
   - Use strong, unique passwords
   - Rotate secrets regularly

2. **Enable HTTPS**
   - Use Let's Encrypt for free SSL
   - Force HTTPS redirects

3. **Database Security**
   - Use strong MongoDB passwords
   - Restrict IP access
   - Enable MongoDB authentication

4. **Rate Limiting**
   - Add rate limiting to API endpoints
   - Use express-rate-limit

5. **Input Validation**
   - Sanitize all user inputs
   - Use express-validator

6. **CORS Configuration**
   - Restrict origins in production
   - Update CORS settings in backend

## Performance Optimization

1. **Backend**
   - Enable compression
   - Add Redis caching
   - Optimize database queries
   - Use PM2 cluster mode

2. **Frontend**
   - Enable code splitting
   - Optimize images
   - Use CDN for static assets
   - Enable browser caching

3. **Database**
   - Add indexes to frequently queried fields
   - Use MongoDB aggregation pipelines
   - Enable query caching

## Support

For deployment issues:
1. Check application logs
2. Verify environment configuration
3. Review this deployment guide
4. Check MongoDB Atlas connection (if using cloud)

---

**Deployment completed successfully!** 🎉
