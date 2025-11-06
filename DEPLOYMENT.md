# 🚀 Deployment Guide

## Overview

This guide covers deploying your AI Girlfriend Dashboard to various hosting platforms.

## Pre-Deployment Checklist

- [ ] All API endpoints tested and working
- [ ] Environment variables configured
- [ ] Production API URL set in `.env.local`
- [ ] Remove or disable mock data
- [ ] Test production build locally (`npm run build && npm run preview`)
- [ ] Update branding and customize colors
- [ ] Test on multiple devices and browsers
- [ ] Set up error tracking (Sentry, LogRocket, etc.)

## Build for Production

```bash
# Create production build
npm run build

# Test production build locally
npm run preview
```

The build output will be in the `dist/` folder.

## Deployment Options

### 1. Vercel (Recommended - Easiest)

**Steps:**

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts
4. Set environment variables in Vercel dashboard

**Environment Variables:**
- Go to Vercel Dashboard → Your Project → Settings → Environment Variables
- Add `VITE_API_BASE_URL`, `VITE_API_KEY`, etc.

**Custom Domain:**
- Vercel Dashboard → Your Project → Settings → Domains

### 2. Netlify

**Steps:**

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Deploy:
```bash
netlify deploy --prod
```

**Or use GitHub integration:**
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. "New site from Git" → Select your repo
4. Build command: `npm run build`
5. Publish directory: `dist`

**Environment Variables:**
- Netlify Dashboard → Site settings → Environment variables

### 3. GitHub Pages

**Steps:**

1. Install gh-pages:
```bash
npm install -D gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/repository-name"
}
```

3. Update `vite.config.ts`:
```typescript
export default defineConfig({
  plugins: [react()],
  base: '/repository-name/', // Your repo name
})
```

4. Deploy:
```bash
npm run deploy
```

### 4. Custom VPS/Server (nginx)

**Steps:**

1. Build locally:
```bash
npm run build
```

2. Upload `dist/` folder to server:
```bash
scp -r dist/* user@your-server:/var/www/html/
```

3. Configure nginx:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Enable gzip
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

4. Restart nginx:
```bash
sudo systemctl restart nginx
```

### 5. AWS S3 + CloudFront

**Steps:**

1. Create S3 bucket
2. Enable static website hosting
3. Upload `dist/` contents to S3
4. Create CloudFront distribution
5. Point to S3 bucket
6. Update DNS to CloudFront URL

### 6. Docker Container

**Create Dockerfile:**
```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Build and run:**
```bash
docker build -t ai-girlfriend-dashboard .
docker run -p 80:80 ai-girlfriend-dashboard
```

## Environment Variables

### Development (.env.local)
```env
VITE_API_BASE_URL=http://localhost:8000
VITE_API_KEY=dev-key
```

### Production
```env
VITE_API_BASE_URL=https://api.yourapp.com
VITE_API_KEY=prod-key-secure
VITE_STRIPE_PUBLIC_KEY=pk_live_xxxxx
```

**Important:** Never commit `.env.local` or production keys to Git!

## SSL/HTTPS Setup

### Vercel/Netlify
- Automatic SSL with Let's Encrypt
- No configuration needed

### Custom Server with Certbot
```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com

# Auto-renewal
sudo certbot renew --dry-run
```

## Performance Optimization

### 1. Enable Compression

**Vite (already configured):**
- Automatic code splitting
- Tree shaking
- Minification

**Server-side (nginx):**
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript;
```

### 2. CDN for Assets

- Use Cloudflare or AWS CloudFront
- Cache static assets
- Reduce server load

### 3. Image Optimization

- Use WebP format
- Compress images
- Lazy load images

## Monitoring & Analytics

### Google Analytics

Add to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Sentry for Error Tracking

```bash
npm install @sentry/react
```

```typescript
// main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: import.meta.env.MODE,
});
```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm install
    
    - name: Build
      run: npm run build
      env:
        VITE_API_BASE_URL: ${{ secrets.API_BASE_URL }}
    
    - name: Deploy to Vercel
      run: vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

## Post-Deployment

### 1. Test Everything
- [ ] All pages load correctly
- [ ] API calls work
- [ ] Payment processing works
- [ ] Forms submit properly
- [ ] Mobile responsiveness
- [ ] Different browsers

### 2. Monitor
- Check error logs
- Monitor API response times
- Track user behavior
- Watch for failed payments

### 3. Backups
- Regular database backups
- Code repository backups
- Configuration backups

## Domain Setup

### DNS Configuration

Point your domain to the hosting platform:

**Vercel:**
- A Record: 76.76.21.21
- CNAME: cname.vercel-dns.com

**Netlify:**
- A Record: 75.2.60.5
- CNAME: your-site.netlify.app

**Custom Server:**
- A Record: Your server IP

### Subdomain for API

```
dashboard.yourdomain.com → Frontend
api.yourdomain.com → Backend
```

## Troubleshooting

### Build Fails
```bash
# Clear cache
rm -rf node_modules dist
npm install
npm run build
```

### Environment Variables Not Working
- Ensure they start with `VITE_`
- Restart dev server after changes
- Check `.env.local` exists and is not in `.gitignore`

### 404 on Refresh
- Configure server for SPA routing
- Add redirect rules (see nginx config above)

### API CORS Issues
- Update backend CORS settings
- Allow your production domain
- Include credentials if needed

## Security Checklist

- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] API keys not in frontend code
- [ ] CORS properly configured
- [ ] Rate limiting on API
- [ ] Input validation
- [ ] XSS protection
- [ ] CSRF tokens if needed

## Scaling

### When to Scale
- Response time > 3 seconds
- Server CPU > 80%
- Many concurrent users

### How to Scale
1. Enable CDN
2. Add load balancer
3. Horizontal scaling (more servers)
4. Database optimization
5. Caching (Redis)

## Rollback Plan

### Keep Previous Versions
```bash
# Tag releases
git tag v1.0.0
git push origin v1.0.0

# Rollback if needed
git checkout v1.0.0
npm run build
# Deploy
```

### Vercel Rollback
- Go to Deployments
- Click on previous deployment
- "Promote to Production"

## Cost Optimization

### Free Tiers
- **Vercel:** Free for hobby projects
- **Netlify:** 100GB bandwidth/month free
- **GitHub Pages:** Free for public repos

### Paid Recommendations
- **Vercel Pro:** $20/month (custom domains, analytics)
- **AWS:** Pay per use
- **DigitalOcean:** $5/month VPS

## Support & Maintenance

### Regular Updates
```bash
# Update dependencies
npm update

# Check for security issues
npm audit
npm audit fix
```

### Monitoring Tools
- **Uptime:** UptimeRobot, Pingdom
- **Errors:** Sentry, LogRocket
- **Analytics:** Google Analytics, Mixpanel

---

## Quick Deploy Commands

```bash
# Vercel
vercel --prod

# Netlify
netlify deploy --prod

# GitHub Pages
npm run deploy

# Docker
docker build -t dashboard . && docker run -p 80:80 dashboard
```

**You're ready to deploy! 🚀**
