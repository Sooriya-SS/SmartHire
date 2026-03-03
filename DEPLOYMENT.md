# Deployment Guide

## 🚀 Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend)

#### Backend on Render
1. Create account on [Render](https://render.com)
2. Create new Web Service
3. Connect GitHub repository
4. Configure:
   - Build Command: `cd server && npm install`
   - Start Command: `cd server && npm start`
   - Environment: Node
5. Add environment variable: `PORT=4000`
6. Deploy

#### Frontend on Vercel
1. Create account on [Vercel](https://vercel.com)
2. Import GitHub repository
3. Configure:
   - Framework: Vite
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`
5. Deploy

### Option 2: Heroku (Full Stack)

#### Backend
```bash
cd server
heroku create smarthire-api
git subtree push --prefix server heroku main
```

#### Frontend
```bash
cd client
heroku create smarthire-app
# Update VITE_API_URL in .env
npm run build
# Deploy dist folder
```

### Option 3: Docker Compose (Self-Hosted)

Create `docker-compose.yml`:
```yaml
version: '3.8'
services:
  backend:
    build: ./server
    ports:
      - "4000:4000"
    environment:
      - NODE_ENV=production
  
  frontend:
    build: ./client
    ports:
      - "80:80"
    environment:
      - VITE_API_URL=http://localhost:4000/api
    depends_on:
      - backend
```

Deploy:
```bash
docker-compose up -d
```

### Option 4: AWS (Production-Grade)

#### Backend on EC2
1. Launch EC2 instance (t2.micro)
2. Install Node.js
3. Clone repository
4. Install dependencies
5. Use PM2 for process management:
```bash
npm install -g pm2
cd server
pm2 start index.js --name smarthire-api
pm2 startup
pm2 save
```

#### Frontend on S3 + CloudFront
1. Build frontend: `npm run build`
2. Create S3 bucket
3. Upload dist/ contents
4. Enable static website hosting
5. Create CloudFront distribution
6. Update API URL in environment

## 🔒 Security Considerations

### Production Checklist
- [ ] Enable HTTPS/SSL
- [ ] Set secure CORS origins
- [ ] Add rate limiting
- [ ] Implement file size limits
- [ ] Validate file types strictly
- [ ] Add authentication (if needed)
- [ ] Use environment variables
- [ ] Enable logging
- [ ] Set up monitoring
- [ ] Regular security updates

### Environment Variables

Backend (.env):
```
PORT=4000
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-domain.com
MAX_FILE_SIZE=10485760
```

Frontend (.env):
```
VITE_API_URL=https://your-backend-domain.com/api
```

## 📊 Monitoring

### Recommended Tools
- **Uptime**: UptimeRobot, Pingdom
- **Errors**: Sentry
- **Analytics**: Google Analytics, Plausible
- **Logs**: Papertrail, Loggly

### Health Check Endpoint

Add to `server/index.js`:
```javascript
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});
```

## 🔧 Performance Optimization

### Backend
- Enable gzip compression
- Add caching headers
- Use CDN for static assets
- Implement request rate limiting

### Frontend
- Code splitting
- Lazy loading components
- Image optimization
- Bundle size optimization

## 📈 Scaling

### Horizontal Scaling
- Use load balancer (AWS ALB, Nginx)
- Deploy multiple backend instances
- Use Redis for session storage
- Implement caching layer

### Database (Future)
- Add PostgreSQL/MongoDB
- Store match history
- User profiles
- Analytics data

## 🐛 Troubleshooting

### Common Issues

**CORS Errors**
- Update CORS_ORIGIN in backend
- Check API URL in frontend

**File Upload Fails**
- Check file size limits
- Verify Multer configuration
- Check server disk space

**Build Fails**
- Clear node_modules
- Delete package-lock.json
- Reinstall dependencies

## 📝 Post-Deployment

1. Test all features in production
2. Monitor error logs
3. Set up alerts
4. Document API endpoints
5. Create backup strategy
6. Plan for updates

## 🎯 Cost Estimation

### Free Tier Options
- Render: Free tier available
- Vercel: Free for personal projects
- Heroku: Free tier (with limitations)

### Paid Options
- AWS: ~$10-20/month (t2.micro + S3)
- DigitalOcean: $5-10/month (Droplet)
- Vercel Pro: $20/month

---

Choose the deployment option that best fits your needs and budget!
