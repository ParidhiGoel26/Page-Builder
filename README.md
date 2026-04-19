# 🧩 Drag-and-Drop Page Builder

🔗 **Live Demo:** https://mellow-froyo-9cf6fb.netlify.app/

---

## 📌 Project Overview

This project is a **dynamic drag-and-drop page builder** built using React.
It allows users to create and customize a personal content page using different types of blocks such as text, images, headers, and markdown.

The application focuses on **interactivity, usability, and clean UI/UX design**, simulating a simplified version of tools like Notion or Wix.

---

## 🚀 Features

* 🧱 Multiple content blocks (Text, Image, Header, Markdown)
* 🔄 Drag-and-drop reordering of blocks
* ✏️ Real-time content editing
* 👀 Edit and Preview mode
* 💾 Persistent data using localStorage
* 🎨 Clean and responsive UI

---

## 🎨 UI/UX Design Choices

* Minimal and intuitive interface for better usability
* Sidebar palette for easy block addition
* Card-based layout for visual separation
* Hover effects and smooth transitions
* Placeholder text for better user guidance
* Preview mode to simulate a real webpage

---

## 🧩 Component Design

The application follows a **modular component-based architecture**:

### Layout Components

* `Palette` → Sidebar for adding blocks
* `Canvas` → Main working area
* `BlockWrapper` → Handles rendering and drag logic

### Block Components

* `TextBlock`
* `ImageBlock`
* `HeaderBlock`
* `MarkdownBlock`

Each block:

* Receives props (`data`, `update`, `mode`)
* Handles its own configuration
* Supports both edit and preview modes

---

## 🧠 State Management Strategy

State is managed using **React Context API**.

* A global `PageContext` stores all blocks
* Each block contains:

  * `id`
  * `type`
  * `data`

### Operations handled:

* Add block
* Update block content
* Delete block
* Reorder blocks (drag-and-drop)

This ensures a **centralized and scalable state management system**.

---

## 🔄 Drag and Drop Implementation

Drag-and-drop functionality is implemented using:

* `@dnd-kit/core`
* `@dnd-kit/sortable`

Features:

* Smooth vertical reordering
* Unique IDs for each block
* Real-time UI updates on drag

---

## 💾 Persistence

Data persistence is handled using **localStorage**:

* Blocks are saved automatically on every update
* Data is loaded when the app initializes
* Ensures user data is retained across sessions

---

## 🛠️ Technologies Used

* React.js
* JavaScript (ES6+)
* Bootstrap (UI styling)
* @dnd-kit (drag-and-drop)
* React Markdown
* localStorage API

---

## 📂 Getting Started

This project was bootstrapped with Create React App.

---

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in development mode.
Open http://localhost:3000 to view it in your browser.

---

### `npm run build`

Builds the app for production to the `build` folder.
Optimizes the app for best performance.

---

### `npm test`

Launches the test runner.

---

### `npm run eject`

⚠️ This is a one-way operation.

---

## 📦 Deployment

The app is deployed using Netlify:

🔗 https://mellow-froyo-9cf6fb.netlify.app/

---

## 🎯 Conclusion

This project demonstrates:

* Component-based architecture in React
* Effective state management using Context API
* Drag-and-drop UI interactions
* Persistent data handling
* Clean and intuitive UI/UX design

---

## 🚀 Future Improvements

* Export page as HTML
* Backend integration (save user pages)
* Authentication system
* More block types (video, code, embeds)

---

## 👩‍💻 Author

Developed by **Paridhi Goel**
