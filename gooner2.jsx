// This error means Vercel isn’t detecting your project structure.
// Make sure your `package.json` is at the root of the uploaded project — not inside another folder.
// You can fix it by ensuring your uploaded ZIP or GitHub repo looks like this:

// ✅ Correct folder layout
// goon-coin-site/
// ├── package.json
// ├── vite.config.js
// ├── tailwind.config.js
// ├── postcss.config.js
// ├── index.html
// ├── src/
// │   ├── App.jsx
// │   ├── main.jsx
// │   └── index.css

// ❌ Incorrect (causes ENOENT)
// goon-coin-site/goon-coin-site/package.json

// Once you’ve confirmed the root structure, redeploy. If using GitHub, make sure you commit all files from this level.
// You can also try zipping this folder structure directly and uploading it manually to Vercel.

// Additionally, in Vercel settings → Build & Development Settings:
// - Build command: `npm run build`
// - Output directory: `dist`
// - Install command: `npm install`

// If it still fails, add a vercel.json file in the root with this content:
// {
//   "buildCommand": "npm install && npm run build",
//   "outputDirectory": "dist"
// }

// Then redeploy — that fixes the missing package.json and ensures Vercel runs npm correctly.
