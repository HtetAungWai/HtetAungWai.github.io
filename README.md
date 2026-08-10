# 🛡️ Htet Aung Wai - Cybersecurity Portfolio Website

A modern, ultra-sleek, interactive portfolio website tailored for **Htet Aung Wai**, a Cybersecurity Enthusiast & Ethical Hacker. Built with zero third-party dependencies (pure HTML5, CSS3, and ES6 JavaScript) to guarantee **instant deployment on GitHub Pages** with maximum performance and visual impact.

---

## 🌟 Key Features

- ⚡ **Interactive CLI Terminal**: Launch an embedded Unix shell by clicking the `CLI` button or pressing the `~` (tilde) key. Run commands like `whoami`, `education`, `experience`, `projects`, `skills`, `contact`, `pgp`, `matrix`, `date`, `sudo`, and `clear`.
- 🟢 **Matrix Rain Backdrop**: Live HTML5 canvas matrix digital rain with toggle controls for performance.
- 🎓 **Academic & Education Hub**: Dedicated section detailing degree, specialized cybersecurity coursework, and certifications (CompTIA Security+, TryHackMe Top 3%, PortSwigger Labs).
- 💼 **Job & Practical Trajectory**: Interactive career timeline featuring SOC analysis, lab penetration testing, vulnerability reporting, and IT infrastructure hardening.
- 🛠️ **Project & CTF Showcase**: Filterable showcase (Security Tools, PenTest Audits, CTF Walkthroughs, Defensive Labs) with interactive detail modals and GitHub links.
- 🔒 **Keybase & Secure Contact Channel**: Contact form, instant copy-to-clipboard email button, and interactive PGP Public Key viewer.
- 📱 **100% Fully Responsive**: Designed for modern desktop displays, laptops, tablets, and smartphones.

---

## 🚀 How to Host on GitHub Pages (Step-by-Step)

### Option 1: Main Portfolio Site (`htetaungwai.github.io`)

1. **Create a GitHub Repository**:
   - Go to [GitHub](https://github.com/new).
   - Name your repository exactly: `HtetAungWai.github.io` (replace with your exact GitHub username).
   - Set repository visibility to **Public**.

2. **Upload/Push Your Portfolio Files**:
   Open your terminal/command prompt inside this project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial cybersecurity portfolio release"
   git branch -M main
   git remote add origin https://github.com/HtetAungWai/HtetAungWai.github.io.git
   git push -u origin main
   ```

3. **Your Website is LIVE!** 🎉
   - GitHub Pages will automatically build and publish your site at:
     **`https://htetaungwai.github.io`**

---

### Option 2: Standard Repository Hosting

If you push to a repository named `portfolio`:
1. Push your code to a repository named `portfolio`.
2. Go to **Settings** -> **Pages** in your GitHub repository.
3. Under **Build and deployment** -> **Source**, select **Deploy from a branch**.
4. Set branch to `main` / `root` and click **Save**.
5. Your portfolio will be live at:
   **`https://htetaungwai.github.io/portfolio`**

---

## ✏️ How to Customize Your Information

- **Edit Profile Info / Avatar**: Update `assets/avatar.jpg` or swap out the image file in `assets/`.
- **Edit Education & Experience**: Open `index.html` and edit the contents inside `<section id="education">` and `<section id="experience">`.
- **Edit Projects & CTF Writeups**:
  - Update the card HTML in `index.html` under `<div class="projects-grid">`.
  - Update technical details and code snippets in `main.js` inside `const projectDetails = { ... }`.
- **Edit PGP Key / Email**: Update your email address and PGP block in `index.html` and `main.js`.

---

## 💻 Tech Stack

- **Structure**: HTML5 (Semantic Tags, ARIA Accessibility)
- **Styling**: Modern CSS3 (Custom Properties, Flexbox, Grid, Glassmorphism, CSS Animations)
- **Scripting**: Vanilla JavaScript (ES6+, Canvas API, Event Listeners)
- **Icons & Fonts**: FontAwesome 6, Google Fonts (`Outfit` & `Fira Code`)
