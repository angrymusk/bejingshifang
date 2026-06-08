# Beijing Shifang Tiancheng Trading Co., Ltd.
### 北京十方天成贸易有限公司

A clean, minimalist retail website for a brick-and-mortar household goods store located in Mentougou District, Beijing.

---

## 📁 File Structure

```
shifang-website/
├── index.html          ← Main page (single-page layout)
├── css/
│   └── style.css       ← All styles
├── js/
│   └── main.js         ← Scroll effects, nav, animations
└── README.md
```

---

## 🚀 Deploying on GitHub Pages

1. **Create a new GitHub repository**
   - Go to https://github.com/new
   - Name it `shifang-website` (or any name you prefer)
   - Set it to **Public**
   - Click **Create repository**

2. **Upload all files**
   - Click **Add file → Upload files**
   - Upload the entire folder contents (keeping the `css/` and `js/` subfolders intact)
   - Commit with message: `Initial website launch`

3. **Enable GitHub Pages**
   - Go to **Settings → Pages**
   - Under **Source**, select `main` branch, root folder `/`
   - Click **Save**
   - Your site will be live at: `https://yourusername.github.io/shifang-website/`

---

## ✏️ Customization Guide

### Update business info
- **Phone / WeChat / Email** → Edit `index.html`, find the `contact__item` divs
- **Business hours** → Find the hours section in `index.html`
- **Address** → Already set to your registered address

### Change colors
Open `css/style.css` and edit the `:root` variables at the top:
```css
--gold:   #b8935a;   /* Accent gold color */
--ink:    #1a1714;   /* Main dark color */
--paper:  #faf8f5;   /* Background cream */
```

### Add your own photos
Replace the emoji icon grid in the About section with a real `<img>` tag:
```html
<img src="images/your-photo.jpg" alt="Store interior" />
```

---

## 🌐 No build tools required
This is pure HTML/CSS/JS — no Node.js, no npm, no bundler. Just open `index.html` in a browser or deploy directly to GitHub Pages.

---

*© 2025 Beijing Shifang Tiancheng Trading Co., Ltd.*
