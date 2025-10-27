# React Portfolio

A beautiful, modern portfolio built with React + Vite. Features dark/light mode, responsive design, smooth scrolling, and mobile navigation.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Visit the URL shown in terminal (usually `http://localhost:5173`)

## Customize Your Portfolio

### Personal Information
Edit `src/App.tsx` to update:
- **Name:** Change "Your Name" in hero section and footer
- **About:** Update the about section text
- **Location/Experience:** Modify the info card details
- **Skills:** Add/remove skills in the skills section

### Projects
Replace the sample projects in the projects section:
```tsx
// In src/App.tsx, find the projects mapping
{[1,2,3].map(i => (
  <article className="card" key={i}>
    <div className="card-body">
      <h3>Your Project Name</h3>
      <p>Project description...</p>
      <div className="tag-row">
        <span className="tag">React</span>
        <span className="tag">TypeScript</span>
      </div>
    </div>
    <div className="card-actions">
      <a className="button small" href="https://your-live-site.com" target="_blank" rel="noreferrer noopener">Live</a>
      <a className="button small" href="https://github.com/yourusername/repo" target="_blank" rel="noreferrer noopener">Code</a>
    </div>
  </article>
))}
```

### Styling
- **Colors:** Edit CSS variables in `src/styles.css` under `:root` and `[data-theme="light"]`
- **Logo:** Replace "YN" in the header with your initials or an SVG
- **Fonts:** Change the Google Fonts import in `index.html`

## Build & Deploy

### Build for Production
```bash
npm run build
```
Outputs to `dist/` folder.

### Deploy Options
- **Netlify:** Drag & drop the `dist/` folder
- **Vercel:** Connect your GitHub repo
- **GitHub Pages:** Push to repo, enable Pages from `dist/` folder
- **Any static host:** Upload the `dist/` folder contents

## Features

- ✅ **Responsive Design** - Works on all devices
- ✅ **Dark/Light Mode** - Toggle with theme button
- ✅ **Smooth Scrolling** - Between sections
- ✅ **Active Navigation** - Highlights current section
- ✅ **Mobile Menu** - Collapsible navigation
- ✅ **Modern CSS** - CSS Grid, Flexbox, custom properties
- ✅ **Accessibility** - Semantic HTML, ARIA labels
- ✅ **Performance** - Optimized with Vite

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **CSS3** - Modern styling with custom properties
- **Inter Font** - Typography

## License

MIT - Feel free to use for your own portfolio!

