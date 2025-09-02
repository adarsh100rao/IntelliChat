# Sidebar Chat with Resizable Panel & Gemini API

A responsive **chat sidebar application** built with **HTML, Tailwind CSS, and JavaScript**.  
The sidebar includes a resizable panel, smooth animations, and integrates with **Google Gemini API** to simulate AI-powered chat responses.

---

## 🚀 Features

- 📱 **Responsive Design** – Sidebar works on desktop & mobile.  
- 💬 **Chat Support UI** – Send and receive messages with clean bubbles.  
- ⚡ **Google Gemini Integration** – AI-generated replies using Gemini API.  
- ↔️ **Resizable Sidebar** – Drag the right edge to resize between `320px` and `800px`.  
- 🎨 **Modern Styling** – TailwindCSS + custom CSS (scrollbars, text shadows, transitions).  
- 🌙 **Overlay Support** – On mobile, sidebar opens as an overlay.

---

## 📂 Project Structure

├── index.html # Main HTML structure
├── styles.css # Custom CSS (fonts, transitions, scrollbar, etc.)
├── script.js # JavaScript logic (sidebar toggle, resizing, chat API)
└── README.md # Project documentation


## 🛠️ Setup & Usage

1. **Clone or download** this repository.
2. Make sure you have a modern browser with JavaScript enabled.
3. Open `index.html` in your browser.

That’s it! 🎉

---

## 🔑 API Key Setup

This project uses the **Gemini API**.

- In `script.js`, replace the demo `apiKey` value with your own key:

```javascript
const apiKey = "YOUR_API_KEY_HERE";