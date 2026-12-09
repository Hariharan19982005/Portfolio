# HARIHARAN S — Personal Portfolio Website

A modern, dark-themed, fully mobile-responsive personal portfolio built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** for internship applications, campus placements, and Full Stack Developer opportunities.

## Project Structure

```text
portfolio/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   ├── images/
│   │   └── profile.svg        # Placeholder portrait (replace with your photo)
│   ├── icons/
│   │   └── favicon.svg        # Site favicon
│   └── resume.pdf             # Placeholder PDF (replace with your actual resume)
│
└── README.md
```

## Features

- **Responsive Design**: Optimized across mobile (`320px`, `375px`, `390px`, `430px`), tablet (`768px`, `1024px`), laptop (`1366px`), and desktop (`1920px`) screens with zero horizontal overflow.
- **Navigation**: Sticky glassmorphic navbar, active section highlighting, and accessible mobile hamburger drawer.
- **Dark Theme & Theme Toggle**: Deep navy/obsidian aesthetic with cyan, electric blue, and violet accents, plus an optional light theme toggle persisted via `localStorage`.
- **Interactive Technical Skills**: Filterable skill categories (`Languages`, `Frontend`, `Backend`, `Database`, `Core CS`, `Tools`) and selectable cards.
- **Project Showcase**: Detailed cards for:
  1. Court Case Management System (`Java`, `MySQL`, `Data Structures`, `File Handling`)
  2. Heart Disease Prediction (`Python`, `Machine Learning`, `Flask`)
  3. Kala Connect (`HTML`, `CSS`, `JavaScript`, `Node.js`, `Express.js`, `MongoDB`)
  4. Smart Bus AI Attendance and Security System (`Python`, `MySQL`, `Gmail SMTP`)
- **Education & Editable Certifications**: Timeline layout for Kongu Engineering College (B.E. CSE, 3rd Year) and editable cards for certifications and achievements.
- **Contact Form & Quick Actions**: Client-side validated contact form with live character counter, `mailto:` handoff, and one-click email copy.

## How to Customize

1. **Profile Photo**: Place your photo in `assets/images/` (for example, `assets/images/profile.jpg`) and update the `src` attribute on `<img class="profile-img" ...>` in `index.html`.
2. **Resume PDF**: Replace `assets/resume.pdf` with your actual resume PDF file. The **Download Resume** button in the Hero section links directly to `assets/resume.pdf`.
3. **Project GitHub Links**: In `index.html`, find each project's `<!-- TODO: Replace href ... -->` comment, update the `href` attribute to your repository URL, and remove `data-placeholder-repo="true"`.
4. **Certifications & Achievements**: Edit or duplicate the `.cert-card` blocks inside `#certifications` in `index.html`.

## Running Locally

Open `index.html` directly in a browser, or serve the `portfolio` folder with any static file server (for example, VS Code Live Server or `npx serve`).
