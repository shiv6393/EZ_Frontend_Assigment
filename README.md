# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.




# 🎬 EZ Front-End Internship Assignment — Varnan Films Website (Home Page)

This project was developed as part of the **Front-End Developer Assignment** given by **EZ**.  
The goal of this assignment was to **recreate the “Varnan Films” Home Page** from a provided **Figma design**, ensuring:
- Pixel-perfect responsive layout
- Proper component structure using React.js
- Clean, maintainable Tailwind CSS design
- Functional navigation and interactivity

---

## ✨ **Objective**

> To build a **responsive, single-page web application** replicating the provided design while demonstrating best practices in layout, styling, and routing.

---

## 🚀 **Tech Stack**

| Technology | Purpose |
|-------------|----------|
| **React.js (Vite)** | Front-end framework |
| **Tailwind CSS** | Styling & responsiveness |
| **Lucide React Icons** | Modern icon system |
| **React Router DOM** | Page navigation |
| **JavaScript (ES6)** | Core language |
| **Figma** | UI design reference |

---

## 🧩 **Features Implemented**

✅ Fully responsive layout (desktop, tablet, mobile)  
✅ Pixel-perfect alignment with Figma design  
✅ Navigation bar with route-based navigation  
✅ “Let’s Talk” button → redirects to contact form page  
✅ Interactive sections:
   - **Their Stories Section** (branding & storytelling visuals)
   - **Highlight Reel** (video showcase with film frame layout)
   - **Contact Form Page** (user-friendly, aesthetic form)
✅ Custom typography and background integration  
✅ Smooth hover transitions & animations  

---

## 📁 **Project Structure**

├── src
│ ├── components
│ │ ├── Navbar.jsx
│ │ ├── Hero.jsx
│ │ ├── AboutUs.jsx
│ │ ├── Services.jsx
│ │ ├── StoriesSection.jsx
│ │ ├── HighlightReel.jsx
│ │ └── ContactForm.jsx
│ ├── assets
│ │ └── (All images from Figma placed here)
│ ├── App.jsx
│ └── main.jsx
├── public
│ └── BG (2).png
└── README.md






---

## 🧠 **Key Learnings**

- Efficient use of **Tailwind utility classes** for design precision.  
- Implementing **React Router** for SPA navigation.  
- Understanding **Figma-to-code translation** for production-grade UI.  
- Structuring reusable components with clean, readable code.  
- Managing responsive design using **flex, grid, and absolute positioning**.

---

## 🧭 **How to Run Locally**

1. **Clone the Repository**
   ```bash
   git clone https://github.com/<your-username>/ez-assignment-varnan-homepage.git
