# Todo List Application

A modern, feature-rich, and beautifully animated todo list application built with React, Tailwind CSS, and shadcn/ui components.

<img width="943" height="584" alt="image" src="https://github.com/user-attachments/assets/9298696f-7d88-42d4-8b29-b0e906902d55" />


## ✨ Features

### Core Features
- ✅ **Add Tasks** - Create new todos with a clean, intuitive interface
- ✅ **Mark Complete/Incomplete** - Toggle task completion with smooth animations
- ✅ **Delete Tasks** - Remove individual tasks with confirmation
- ✅ **Task Counter** - Real-time count of active and completed tasks
- 💾 **Persistent Storage** - Tasks are saved to localStorage and persist between sessions

### Advanced Features
- 🔍 **Search & Filter** - Search tasks by text and filter by status (All, Active, Completed)
- 🎯 **Priority Levels** - Assign Low, Medium, or High priority with visual indicators
- 📅 **Due Dates** - Set optional due dates with calendar picker
- ✏️ **Edit Tasks** - In-place editing of task text, priority, and due dates
- 🗑️ **Bulk Actions** - Clear all completed tasks at once
- 🌓 **Dark/Light Mode** - Toggle between themes with smooth transitions
- 🎨 **Smooth Animations** - Framer Motion powered micro-interactions

### Design & UX
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- 🎭 **Modern UI** - Clean, minimalist design using shadcn/ui components
- ⚡ **Smooth Animations** - Every interaction is enhanced with meaningful animations
- 🎨 **Visual Priority System** - Color-coded borders and backgrounds for priorities
- 📊 **Smart Due Date Indicators** - Visual cues for overdue, today, and upcoming tasks

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🛠️ Technology Stack

- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui component library
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **State Management**: React Hooks (useReducer, useState)
- **Persistence**: Browser localStorage

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.jsx
│   │   ├── card.jsx
│   │   ├── checkbox.jsx
│   │   ├── dialog.jsx
│   │   ├── input.jsx
│   │   ├── select.jsx
│   │   ├── calendar.jsx
│   │   └── popover.jsx
│   ├── Header.jsx          # App header with title and theme toggle
│   ├── TodoInput.jsx       # Task creation form
│   ├── FilterControls.jsx  # Search and filter controls
│   ├── TodoList.jsx        # List container component
│   ├── TodoItem.jsx        # Individual task component
│   ├── ThemeToggle.jsx     # Dark/light mode toggle
│   └── ConfirmDialog.jsx   # Confirmation modal
├── hooks/
│   └── useTodos.js         # Custom hook for todo state management
├── lib/
│   └── utils.js            # Utility functions and constants
├── App.jsx                 # Main application component
├── main.jsx               # React entry point
└── index.css              # Global styles and CSS variables
```

## 🎯 Usage Guide

### Adding Tasks
1. Type your task in the main input field
2. Click the flag icon to set priority and due date (optional)
3. Press Enter or click "Add" to create the task

### Managing Tasks
- **Complete**: Click the checkbox to mark as done
- **Edit**: Click the edit icon to modify text, priority, or due date
- **Delete**: Click the trash icon to remove a task

### Filtering & Search
- Use the search bar to find tasks by text
- Filter by status: All, Active, or Completed
- Clear all completed tasks with the "Clear Completed" button

### Themes
- Click the sun/moon icon in the header to toggle between light and dark modes
- Your preference is saved and will persist between sessions

## 🎨 Customization

The app uses CSS variables for theming, making it easy to customize colors:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96%;
  --accent: 210 40% 96%;
  /* ... more variables */
}
```

Priority colors can be customized in `src/lib/utils.js`:

```javascript
export const PRIORITY_COLORS = {
  low: "border-l-green-500 bg-green-50 dark:bg-green-950/20",
  medium: "border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950/20", 
  high: "border-l-red-500 bg-red-50 dark:bg-red-950/20"
}
```

---

Built with ❤️ using React, Tailwind CSS, and shadcn/ui
