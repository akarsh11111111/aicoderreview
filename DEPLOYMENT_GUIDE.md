# 🚀 Deployment Guide - AI Code Review System

**Target:** Production-Ready Deployment to AWS/Google Cloud/Azure

---

## 📋 Pre-Deployment Checklist

### Backend
- [ ] All tests passing (`python test_full_pipeline.py`)
- [ ] Environment variables secured in `.env.production`
- [ ] CORS configured for production domain
- [ ] MongoDB Atlas IP whitelist updated
- [ ] GitHub token rotation scheduled
- [ ] Logging configured (structured JSON)
- [ ] Error tracking setup (Sentry/LogRocket)

### Frontend
- [ ] Build successful (`npm run build`)
- [ ] All pages accessible
- [ ] API endpoints pointing to production URL
- [ ] Analytics configured
- [ ] Error reporting enabled
- [ ] Performance monitoring active

---

## 🐳 Docker Deployment

### Backend Dockerfile
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Frontend Dockerfile
```dockerfile
FROM node:16 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose (Development)
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      MONGODB_URI: ${MONGODB_URI}
      GITHUB_TOKEN: ${GITHUB_TOKEN}
      GEMINI_API_KEY: ${GEMINI_API_KEY}
    volumes:
      - ./backend:/app

  frontend:
    build: ./frontend
    ports:
      - "5173:5173"
    environment:
      VITE_API_URL: http://backend:8000

  mongodb:
    image: mongo:5.0
    environment:
      MONGO_INITDB_ROOT_USERNAME: root
      MONGO_INITDB_ROOT_PASSWORD: password
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

---

## ☁️ AWS Deployment

### Architecture
```
Route 53 (DNS)
    ↓
CloudFront (CDN)
    ↓
┌─────────────────┐
│   Frontend      │
│   S3 + CloudFront
└─────────────────┘
    ↓
┌─────────────────┐
│   API Gateway   │
│   + Lambda/ECS  │
└─────────────────┘
    ↓
┌─────────────────┐
│  RDS MongoDB    │
│  + Backup       │
└─────────────────┘
```

### Step 1: Setup RDS MongoDB
```bash
# Create MongoDB instance in AWS RDS
aws rds create-db-instance \
  --db-instance-identifier ai-codereview-db \
  --db-instance-class db.t3.medium \
  --engine mongoDB \
  --allocated-storage 20
```

### Step 2: Deploy Backend to ECS
```bash
# Create ECR repository
aws ecr create-repository --repository-name ai-codereview-backend

# Build and push
docker build -t ai-codereview-backend ./backend
docker tag ai-codereview-backend:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/ai-codereview-backend:latest
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/ai-codereview-backend:latest

# Create ECS task definition (from backend/ecs-task-definition.json)
aws ecs register-task-definition --cli-input-json file://ecs-task-definition.json

# Create ECS service
aws ecs create-service --cluster ai-codereview --service-name backend --task-definition ai-codereview-backend --desired-count 2
```

### Step 3: Deploy Frontend to S3 + CloudFront
```bash
# Build frontend
cd frontend
npm run build

# Upload to S3
aws s3 sync dist/ s3://ai-codereview-frontend/

# Invalidate CloudFront
aws cloudfront create-invalidation --distribution-id E123EXAMPLE --paths "/*"
```

### Step 4: Setup GitHub Webhook
```bash
# Update webhook URL to production
# Repository Settings → Webhooks
# Payload URL: https://api.yourdomain.com/api/webhook/github
```

---

## 🔑 Environment Variables (Production)

### Backend `.env.production`
```env
# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/codereview?retryWrites=true&w=majority

# GitHub (Rotate quarterly)
GITHUB_TOKEN=ghp_YOUR_NEW_TOKEN_HERE
GITHUB_WEBHOOK_SECRET=your_secure_webhook_secret

# Gemini AI
GEMINI_API_KEY=your_gemini_key_here
GEMINI_MODEL=gemini-2.5-flash

# Security
CORS_ORIGINS=https://yourdomain.com
JWT_SECRET=your_jwt_secret_key_here

# Logging
LOG_LEVEL=INFO
SENTRY_DSN=https://your-sentry-dsn

# Rate Limiting
RATE_LIMIT_PER_MINUTE=100
```

### Frontend `.env.production`
```env
VITE_API_URL=https://api.yourdomain.com
VITE_ANALYTICS_ID=your_analytics_key
```

---

## 📊 Monitoring & Observability

### CloudWatch Metrics
```python
# In backend/services/monitoring.py
import boto3

cloudwatch = boto3.client('cloudwatch')

def log_review_metric(score, processing_time):
    cloudwatch.put_metric_data(
        Namespace='AICodeReview',
        MetricData=[
            {'MetricName': 'ReviewScore', 'Value': score},
            {'MetricName': 'ProcessingTime', 'Value': processing_time},
        ]
    )
```

### Sentry Error Tracking
```python
import sentry_sdk
from sentry_sdk.integrations.fastapi import FastApiIntegration

sentry_sdk.init(
    dsn=os.getenv("SENTRY_DSN"),
    integrations=[FastApiIntegration()],
    traces_sample_rate=0.1
)
```

### Frontend Analytics (Segment/Mixpanel)
```javascript
// In frontend/src/services/analytics.js
export const trackEvent = (event, properties) => {
  window.analytics?.track(event, properties);
};

trackEvent('review_viewed', { score: 92, repository: 'api' });
```

---

## 🔒 Security Hardening

### Backend Security
```python
# Rate limiting
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter

# HTTPS only
@app.middleware("http")
async def add_security_headers(request, call_next):
    response = await call_next(request)
    response.headers["Strict-Transport-Security"] = "max-age=31536000"
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response
```

### Frontend Security
```javascript
// Content Security Policy headers (configured in nginx/vercel)
{
  "headers": [
    {
      "key": "Content-Security-Policy",
      "value": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'"
    }
  ]
}
```

---

## 🧪 Performance Optimization

### Backend
- Add Redis caching for frequent queries
- Implement database indexes on `repository`, `created_at`
- Use connection pooling (Motor handles this)
- Add async request timeout

### Frontend
- Code splitting by route
- Image optimization (next-gen formats)
- Bundle analysis (`npm run analyze`)
- CDN configuration for static assets

---

## 📈 Scaling Strategy

### Horizontal Scaling
- **Backend:** Deploy multiple ECS instances behind load balancer
- **Frontend:** CloudFront handles auto-scaling
- **Database:** MongoDB Atlas auto-scaling

### Caching Strategy
```
User Request
    ↓
CloudFront Cache (1 hour)
    ↓
Backend Cache Layer (Redis, 5 min)
    ↓
Database Query (if needed)
```

### Load Testing
```bash
# Using Apache Bench
ab -n 1000 -c 100 https://api.yourdomain.com/api/reviews

# Using k6
k6 run load-test.js
```

---

## 🚨 Incident Response

### Backend Goes Down
1. Check ECS task logs
2. Verify MongoDB connection
3. Check GitHub API rate limits
4. Rollback to previous version if needed

### Database Issues
1. Enable read replicas
2. Restore from backup
3. Migrate to new instance if needed

### High API Latency
1. Check CloudWatch metrics
2. Analyze slow queries
3. Scale horizontally
4. Optimize database indexes

---

## 📋 Maintenance Schedule

### Daily
- Monitor error rates in Sentry
- Check CloudWatch dashboards
- Review GitHub webhook logs

### Weekly
- Analyze performance trends
- Update security patches
- Review user feedback

### Monthly
- Rotate GitHub tokens
- Backup database manually
- Update dependencies
- Performance optimization review

### Quarterly
- Security audit
- Cost analysis
- Capacity planning
- Team review

---

## 🚀 Zero-Downtime Deployment

### Blue-Green Deployment
```bash
# Deploy new version to "green" environment
# Run tests against green
# Switch traffic from blue to green
# Keep blue as rollback option
# After 24h, tear down blue
```

### Rolling Updates (ECS)
```bash
aws ecs update-service \
  --cluster ai-codereview \
  --service backend \
  --force-new-deployment \
  --desired-count 2
```

---

## 💾 Backup & Disaster Recovery

### MongoDB Backup
```bash
# Manual backup
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/" --out ./backup

# AWS RDS Automated
# Retention: 30 days
# Multi-AZ: Enabled
```

### Disaster Recovery Plan
- **RTO (Recovery Time Objective):** 1 hour
- **RPO (Recovery Point Objective):** 15 minutes
- **Backup Location:** S3 + Cross-region
- **Restore Procedure:** Documented and tested monthly

---

## ✅ Post-Deployment

### Smoke Tests
```bash
# Health check
curl https://api.yourdomain.com/health

# API test
curl https://api.yourdomain.com/api/reviews

# Frontend test
curl https://yourdomain.com -I | grep 200
```

### Performance Baselines
- Backend API response: < 500ms
- Frontend load time: < 2s
- Review processing: < 10s

### Alerts Setup
- Slack notifications for errors
- PagerDuty for critical issues
- Daily digest of metrics

---

## 📞 Rollback Procedure

If deployment fails:
```bash
# Option 1: Previous Docker image
docker pull 123456789.dkr.ecr.us-east-1.amazonaws.com/ai-codereview-backend:previous
docker run -p 8000:8000 --env-file .env.production <image-id>

# Option 2: ECS rollback
aws ecs update-service \
  --cluster ai-codereview \
  --service backend \
  --task-definition ai-codereview-backend:previous
```

---

**Deployment Ready! 🎉**

For specific cloud provider instructions, refer to:
- AWS: https://docs.aws.amazon.com/
- Google Cloud: https://cloud.google.com/docs
- Azure: https://docs.microsoft.com/en-us/azure/
