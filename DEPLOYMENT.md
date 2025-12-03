# Deployment Guide

## Option 1: Vercel (Recommended - Fastest)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Vercel auto-detects Next.js and deploys
6. Get your live URL in ~2 minutes

## Option 2: Netlify

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `.next`
7. Deploy

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## What to Submit

Via Dover application form:

1. **Live Preview URL**: Your Vercel/Netlify deployment URL
2. **GitHub Repository**: Public repo with your source code

Make sure your repository includes:
- ✅ All source code
- ✅ README.md with design decisions
- ✅ package.json
- ✅ tsconfig.json

## Troubleshooting

**Build fails on deployment?**
- Check that all TypeScript files have proper types
- Ensure `next`, `react`, and `react-dom` are in dependencies (not devDependencies)

**Page looks broken?**
- Verify the build completed successfully
- Check browser console for errors
- Ensure all component imports are correct

## Testing Before Submission

1. Test locally: `npm run dev`
2. Test production build: `npm run build && npm start`
3. Verify both views (Overview & Practice Tests tabs work)
4. Check all components render correctly
5. Test hover states and interactions
