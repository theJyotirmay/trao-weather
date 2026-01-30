# 🚀 Deployment Guide

## Backend (Render) - ✅ DEPLOYED
**Live URL:** https://trao-weather.onrender.com
**Service ID:** srv-d5u4eu2qcgvc738rpgg0

### Environment Variables Set:
- `PORT=5000`
- `NODE_ENV=production`
- `MONGO_URI` (MongoDB Atlas connection string)
- `JWT_SECRET`
- `WEATHER_API_KEY`
- `OPENAI_API_KEY`

---

## Frontend (Vercel) - 🔄 READY TO DEPLOY

### Step-by-Step Vercel Deployment:

1. **Go to:** https://vercel.com
2. **Sign up/Login** with GitHub
3. **Click:** "Add New" → "Project"
4. **Import** your `trao-weather` repository
5. **Configure Project:**
   - **Framework Preset:** Next.js
   - **Root Directory:** `client`
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** `.next` (auto-detected)
   - **Install Command:** `npm install` (auto-detected)

6. **Add Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL=https://trao-weather.onrender.com/api
   ```

7. **Click:** "Deploy"

---

## Important Notes:

### CORS Configuration
Make sure your backend (`server/src/app.ts`) allows requests from your Vercel domain:
```typescript
const allowedOrigins = [
  'http://localhost:3000',
  'https://your-app.vercel.app', // Add your Vercel URL here after deployment
];
```

### Free Tier Limitations:
- **Render:** Backend sleeps after 15 min inactivity (30-60s cold start)
- **Vercel:** 100GB bandwidth/month, unlimited deployments
- **MongoDB Atlas:** 512MB storage

### After Vercel Deployment:
1. Copy your Vercel URL (e.g., `https://trao-weather.vercel.app`)
2. Update CORS in backend to allow this domain
3. Redeploy backend on Render

---

## Testing Checklist:
- [ ] Backend health check: `https://trao-weather.onrender.com/api/health`
- [ ] Frontend loads correctly
- [ ] User registration works
- [ ] User login works
- [ ] Weather data fetches correctly
- [ ] AI agent features work

---

## Useful Commands:

### Local Development:
```bash
# Backend
cd server
npm run dev

# Frontend
cd client
npm run dev
```

### Check Logs:
- **Render:** https://dashboard.render.com → Your Service → Logs
- **Vercel:** https://vercel.com → Your Project → Deployments → View Logs
