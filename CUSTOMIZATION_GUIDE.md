# 🎨 TechVerse Customization Guide

Quick guide to customize your tech blog website. No coding experience needed!

## 🎯 Quick Changes (Easiest)

### Change Website Title
**File:** `index.html`

Find: `<title>TechVerse - Modern Tech Blog</title>` (Line 5)

Replace with: `<title>Your Blog Name - Your Tagline</title>`

---

### Change Brand Name
**File:** `index.html`

Find: `<span>TechVerse</span>` (Line 15)

Replace with: `<span>Your Brand Name</span>`

Find all instances in footer and update accordingly.

---

### Change Hero Message
**File:** `index.html`

Find and modify (Lines 43-44):
```html
<h1 class="hero-title">Welcome to TechVerse</h1>
<p class="hero-subtitle">Explore cutting-edge technology, innovation, and digital insights</p>
```

Replace with your own title and subtitle.

---

## 🎨 Color Changes (Easy)

**File:** `styles.css`

Scroll to the top and find the `:root` section (Lines 6-14). Edit these colors:

```css
:root {
    /* Change these colors to customize the entire website */
    --primary: #00d4ff;           /* Main cyan color */
    --secondary: #7c3aed;         /* Purple accent color */
    --bg-dark: #0f1b3c;           /* Dark background */
    --bg-light: #1a2847;          /* Medium dark background */
    --text-primary: #f0f4f8;      /* Main text color */
    --text-secondary: #a0aec0;    /* Secondary text color */
}
```

### Popular Color Palettes to Try:

**Dark Purple Theme:**
```css
--primary: #a78bfa;
--secondary: #c084fc;
--bg-dark: #1f1033;
```

**Neon Pink Theme:**
```css
--primary: #ff006e;
--secondary: #00f5ff;
--bg-dark: #0a0014;
```

**Green Tech Theme:**
```css
--primary: #00ff88;
--secondary: #00d9ff;
--bg-dark: #001a1f;
```

---

## 📝 Content Changes (Easy)

### Add New Article
**File:** `script.js`

Find the `articlesData` array (starts around line 12) and add before the closing `];`:

```javascript
{
    id: 13,
    title: 'Your Article Title Here',
    excerpt: 'Write a brief description of your article that will appear in the grid...',
    category: 'web',  // Options: web, ai, cybersecurity, cloud
    icon: '🚀',       // Use any emoji you like
    author: 'Your Name',
    date: 'April 16, 2026',
    readTime: 7
},
```

Each field:
- `id`: Unique number (increment by 1)
- `title`: Article heading
- `excerpt`: Short description (50-100 words)
- `category`: web, ai, cybersecurity, or cloud
- `icon`: Any emoji (see emoji list below)
- `author`: Your name
- `date`: Publication date
- `readTime`: Estimated reading time in minutes

### Popular Emojis for Tech:
- ⚛️ React
- 🐍 Python
- 🔐 Security
- 🤖 AI
- ☁️ Cloud
- 💻 Web
- 🚀 Launch
- 📘 TypeScript
- 🧠 ML
- 👁️ Vision
- 🔒 Encryption
- 🌐 Internet

---

## 🏢 Update Company Information

### Navigation Brand
**File:** `index.html` Line 15
```html
<span>TechVerse</span>
```
Change to your company/blog name.

### Featured Article
**File:** `index.html` Lines 98-115
Update the badge, title, content, author, and date.

### About Section Statistics
**File:** `index.html` Lines 261-288
Update the numbers in stat cards.

### Categories
**File:** `index.html` Lines 196-227
Modify category titles, descriptions, and icons.

### Footer Contact
**File:** `index.html` Lines 372-373
Update email and phone number.

### Social Media Links
**File:** `index.html` Lines 337-341
Update the `href` attributes to your social profiles.

---

## 🎯 Section Customization Guide

### Hero Section Animation Objects

Want to change the animated shapes? **File:** `styles.css`

- `.floating-cube` - Rotating cube (Line 251)
- `.floating-sphere` - Rotating sphere (Line 258)
- `.floating-pyramid` - Pulsing pyramid (Line 265)

Modify `border` or `width`/`height` to change sizes.

---

### Featured Article Card

**File:** `index.html` Lines 98-115

Replace placeholder icon, category, title, and description with your featured content.

---

### Filter Categories

**File:** `index.html` Lines 157-161

Add more filter buttons:
```html
<button class="filter-btn" onclick="filterArticles('newcategory')">New Category</button>
```

Then add articles with `category: 'newcategory'` to make them appear.

---

## 📱 Typography Changes

**File:** `styles.css`

Change font families (Line 16-17):
```css
--font-main: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
--font-heading: 'Courier New', monospace;
```

Replace with your preferred fonts (must be system fonts for no dependencies).

### Recommended Combinations:
- **Modern**: font-main: 'Trebuchet MS', sans-serif; font-heading: 'Georgia', serif;
- **Tech**: font-main: 'Arial', sans-serif; font-heading: 'Courier New', monospace;
- **Elegant**: font-main: 'Verdana', sans-serif; font-heading: 'Times New Roman', serif;

---

## 🔧 Advanced Customization

### Change Button Styles
**File:** `styles.css` Lines 174-178

The `.btn-primary` and `.btn-secondary` classes control button appearance. Modify:
- `padding`: Button size
- `border-radius`: Button roundness
- `background`: Button colors

### Modify Spacing
**File:** `styles.css` Lines 19-24

All spacing uses CSS variables:
```css
--spacing-xs: 0.5rem;   /* Extra small */
--spacing-sm: 1rem;     /* Small */
--spacing-md: 2rem;     /* Medium */
--spacing-lg: 3rem;     /* Large */
--spacing-xl: 4rem;     /* Extra large */
```

Adjust these to change overall layout spacing.

### Change Animation Speed
**File:** `styles.css`

Find animation definitions and change timing:
```css
animation: float 3s ease-in-out infinite;  /* Change 3s to 2s, 5s, etc. */
```

---

## 🎬 Custom Animations

**File:** `script.js`

Add animation to animations list starting at line 543. Define animation in CSS and call with:

```javascript
element.style.animation = 'animationName 0.5s ease forwards';
```

---

## 🔗 External Resources

### Icon Library
Currently using Font Awesome 6.4.0. Visit https://fontawesome.com/icons for icon codes.

Update `<i>` tags with new icon classes:
```html
<i class="fas fa-star"></i>  <!-- star icon -->
```

---

## 📋 Common Customization Checklist

- [ ] Change website title
- [ ] Update brand name
- [ ] Modify color palette
- [ ] Update hero text
- [ ] Change featured article
- [ ] Update "About" statistics
- [ ] Add your articles
- [ ] Update contact information
- [ ] Set social media links
- [ ] Update footer text
- [ ] Test on mobile

---

## 🚨 Important Notes

1. **Always backup** your files before making major changes
2. **Save and refresh** to see changes in the browser
3. **Keep file structure** - Don't rename or move files
4. **Test changes** in multiple browsers and devices
5. **Validate HTML** if making structural changes

---

## ⚡ Performance Tips

1. Compress images if you add them
2. Keep article excerpts under 150 characters
3. Limit custom fonts to improve load time
4. Test on slow connections

---

## 🆘 Quick Help

**Changes not showing?**
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
- Ensure you saved the file

**Responsive issues?**
- Test with Chrome DevTools (F12)
- Check media queries in CSS

**JavaScript errors?**
- Check browser console (F12 → Console tab)
- Verify all brackets and quotes match

---

## 📚 More Help

See `README.md` for full documentation and feature guide.

Happy Customizing! 🎉
