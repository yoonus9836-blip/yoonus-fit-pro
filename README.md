# Yoonus Fit Pro

A personal gym planner and workout log built with Next.js 15, React 19 and TypeScript.

## Features
- iPhone-friendly premium dark UI
- Onboarding and profile
- 3-day beginner workout plan based on uploaded apartment-gym equipment
- Exercise sets, reps and weight logging
- Rest timer
- Workout history and progress
- Local offline-style persistence using localStorage
- PWA manifest and Apple web-app metadata
- Static export support for GitHub Pages / Netlify / Vercel

## Run locally
1. Install Node.js 20 or newer.
2. Open this folder in Terminal.
3. Run:
   npm install
   npm run dev
4. Open http://localhost:3000

## Build
npm run build

The static site will be generated in the `out` folder.

## Deploy
- Vercel: import the GitHub repository and deploy.
- Netlify: build command `npm run build`, publish directory `out`.
- GitHub Pages: upload the `out` folder using a Pages deployment workflow.

## Add to iPhone Home Screen
1. Open the deployed website in Safari.
2. Tap Share.
3. Tap Add to Home Screen.
4. Tap Add.

## Safety
This is a beginner training planner, not medical advice. Stop for chest pain, dizziness, unusual breathlessness or sharp joint pain. Seek medical or qualified trainer guidance for medical conditions or old injuries.
