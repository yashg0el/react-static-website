# TechNova — React Static Website

A responsive static business website built with React and Vite.

## Run locally

1. Install [Node.js](https://nodejs.org/).
2. Open this project folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually http://localhost:5173).

## Create a production build

```bash
npm run build
```

Vite creates the production website in the `dist/` folder.

## Upload to GitHub

Create a new empty repository on GitHub. Extract this ZIP, open the extracted folder in VS Code, then run:

```bash
git init
git add .
git commit -m "Add React static website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL.

## Deploy

For static hosting, deploy the contents generated in `dist/` to a compatible static host such as Azure Static Web Apps or Azure Storage Static Website.
