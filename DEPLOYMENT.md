# Deployment Guide - AeroServe 24/7

## Prerequisites

- Node.js 18+ and npm
- Web server (nginx, Apache, or similar)
- Backend API server running
- SSL certificate for HTTPS

## Environment Setup

### 1. Create Environment File

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_ENABLE_REALTIME=true
VITE_ENABLE_WEBSOCKET=true
VITE_ENV=production
```

### 2. Install Dependencies

```bash
npm install
```

## Building for Production

### Build the Application

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Build Output

The build creates:
- `dist/index.html` - Main HTML file
- `dist/assets/` - Compiled JavaScript and CSS files
- Static assets with cache-busting hashes

## Deployment Options

### Option 1: Static Hosting (Recommended)

Deploy the `dist/` folder to any static hosting service:

#### Vercel
```bash
npm install -g vercel
vercel --prod
```

#### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

#### AWS S3 + CloudFront
```bash
aws s3 sync dist/ s3://your-bucket-name --delete
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

### Option 2: Traditional Web Server

#### Nginx Configuration

```nginx
server {
    listen 80;
    server_name aeroserve.yourdomain.com;
    
    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name aeroserve.yourdomain.com;
    
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    root /var/www/aeroserve/dist;
    index index.html;
    
    # Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' https:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';" always;
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Single Page Application routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # API proxy (optional - if API is on same domain)
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # WebSocket support
    location /ws {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### Apache Configuration

```apache
<VirtualHost *:80>
    ServerName aeroserve.yourdomain.com
    Redirect permanent / https://aeroserve.yourdomain.com/
</VirtualHost>

<VirtualHost *:443>
    ServerName aeroserve.yourdomain.com
    DocumentRoot /var/www/aeroserve/dist
    
    SSLEngine on
    SSLCertificateFile /path/to/cert.pem
    SSLCertificateKeyFile /path/to/key.pem
    
    <Directory /var/www/aeroserve/dist>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
        
        # SPA routing
        RewriteEngine On
        RewriteBase /
        RewriteRule ^index\.html$ - [L]
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteCond %{REQUEST_FILENAME} !-d
        RewriteRule . /index.html [L]
    </Directory>
    
    # Compression
    <IfModule mod_deflate.c>
        AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
    </IfModule>
    
    # Caching
    <IfModule mod_expires.c>
        ExpiresActive On
        ExpiresByType image/jpg "access plus 1 year"
        ExpiresByType image/jpeg "access plus 1 year"
        ExpiresByType image/gif "access plus 1 year"
        ExpiresByType image/png "access plus 1 year"
        ExpiresByType text/css "access plus 1 month"
        ExpiresByType application/javascript "access plus 1 month"
    </IfModule>
</VirtualHost>
```

### Option 3: Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:

```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Build and run:

```bash
docker build -t aeroserve:latest .
docker run -p 80:80 aeroserve:latest
```

### Option 4: Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  frontend:
    build: .
    ports:
      - "80:80"
    environment:
      - VITE_API_BASE_URL=https://api.yourdomain.com/api
    restart: unless-stopped
    
  # Add your backend services here
```

Run:

```bash
docker-compose up -d
```

## Post-Deployment Checklist

### 1. Verify Deployment

- [ ] Application loads correctly
- [ ] All routes are accessible
- [ ] Login functionality works
- [ ] API calls are successful
- [ ] WebSocket connections work (if enabled)
- [ ] Static assets load properly

### 2. Performance Checks

- [ ] Run Lighthouse audit (target: 90+ score)
- [ ] Verify LCP < 2.5s
- [ ] Check bundle sizes
- [ ] Test on different devices and browsers
- [ ] Verify caching works correctly

### 3. Security Checks

- [ ] HTTPS is enabled
- [ ] Security headers are set
- [ ] CSP policy is configured
- [ ] API authentication works
- [ ] No sensitive data in client-side code
- [ ] CORS is properly configured

### 4. Monitoring Setup

- [ ] Error tracking (Sentry, etc.)
- [ ] Analytics (Google Analytics, etc.)
- [ ] Performance monitoring
- [ ] Uptime monitoring
- [ ] Log aggregation

## Environment-Specific Configurations

### Development
```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_ENABLE_REALTIME=true
VITE_ENV=development
```

### Staging
```env
VITE_API_BASE_URL=https://staging-api.yourdomain.com/api
VITE_ENABLE_REALTIME=true
VITE_ENV=staging
```

### Production
```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_ENABLE_REALTIME=true
VITE_ENABLE_WEBSOCKET=true
VITE_ENV=production
```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Build
      run: npm run build
      env:
        VITE_API_BASE_URL: ${{ secrets.API_BASE_URL }}
    
    - name: Deploy to S3
      uses: jakejarvis/s3-sync-action@master
      with:
        args: --delete
      env:
        AWS_S3_BUCKET: ${{ secrets.AWS_S3_BUCKET }}
        AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
        AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
        SOURCE_DIR: 'dist'
    
    - name: Invalidate CloudFront
      uses: chetan/invalidate-cloudfront-action@v2
      env:
        DISTRIBUTION: ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }}
        PATHS: '/*'
        AWS_REGION: 'us-east-1'
        AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
        AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
```

## Rollback Procedure

### Quick Rollback

If issues are detected after deployment:

1. **Static Hosting**: Revert to previous deployment via hosting platform
2. **Docker**: Roll back to previous image version
3. **Manual**: Replace `dist/` folder with previous backup

### Automated Rollback

```bash
# Tag current deployment
git tag -a v1.0.0 -m "Production deployment"

# If rollback needed
git checkout v0.9.0
npm run build
# Deploy dist/ folder
```

## Troubleshooting

### Common Issues

#### White Screen / 404 Errors
- Check nginx/Apache configuration for SPA routing
- Verify `index.html` is in the correct location
- Check console for JavaScript errors

#### API Connection Issues
- Verify `VITE_API_BASE_URL` is correct
- Check CORS settings on backend
- Verify SSL certificates

#### Build Failures
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear cache: `npm run build -- --force`
- Check for TypeScript errors: `npm run build`

#### Performance Issues
- Check bundle sizes: `npm run build -- --report`
- Verify compression is enabled
- Check CDN/caching configuration

## Support

For deployment issues, contact the DevOps team or refer to:
- [GitHub Issues](https://github.com/your-org/aeroserve/issues)
- Internal documentation
- DevOps handbook

## Maintenance

### Regular Tasks

- Update dependencies monthly: `npm update`
- Security audits: `npm audit`
- Performance monitoring reviews
- Log analysis
- Backup verification

### Emergency Contacts

- DevOps Lead: devops@yourdomain.com
- Platform Owner: platform@yourdomain.com
- 24/7 Support: support@yourdomain.com
