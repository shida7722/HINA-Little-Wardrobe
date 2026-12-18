# HINA — Little Wardrobe

An interactive, zero-dependency HTML5, CSS3, and JavaScript single-page web application featuring a steep diagonal clothing rail for the children's clothing label **HINA**.

## Project Structure

```text
├── index.html        # Main entry point (HTML5)
├── css/
│   └── style.css     # Atelier design system & responsive layout styles
├── js/
│   └── app.js        # Interactive rail navigation, hover peek, detail viewer & loupe zoom
├── assets/           # Local transparent garment PNGs, fabric macros, and lookbook images
└── fonts/            # Cormorant Garamond and Plus Jakarta Sans WOFF2 fonts
```

## Running Locally

1. Install dependencies (Vite dev server for preview):
   ```bash
   npm install
   ```
2. Start the local dev server:
   ```bash
   npm run dev
   ```

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. In your GitHub repository settings, navigate to **Pages**.
3. Under **Build and deployment**, select **Source** as **Deploy from a branch** (Branch: `main` / `gh-pages`, Folder: `/ (root)`).
4. Save and GitHub Pages will publish your site instantly! All asset paths use relative `./` references for seamless compatibility with root domains and subpath repositories.
