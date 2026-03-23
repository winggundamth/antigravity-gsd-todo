# 📝 Premium Todo List

A high-fidelity, modern task management application built with **React**, **TypeScript**, and **Framer Motion**.

![Modern UI](https://img.shields.io/badge/UI-Modern-blueviolet)
![Dark Mode](https://img.shields.io/badge/Mode-System--Based-zinc)
![Animations](https://img.shields.io/badge/Motion-Framer--Motion-blue)

## ✨ Features

- **Fluid Animations**: Physics-based list transitions and reactive micro-interactions powered by Framer Motion.
- **System-Aware Dark Mode**: A premium Zinc-based theme that automatically syncs with your OS settings.
- **Modern Typography**: Leverages the Inter font with advanced OpenType features for maximum legibility.
- **Robust State Management**: Powered by Zustand with persistent local storage.
- **Prioritization**: Tag tasks as Low, Medium, or High priority with visual status indicators.
- **Fully Responsive**: Optimized for all screen sizes, from mobile to desktop.

## 🚀 Tech Stack

- **Core**: [React 18](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Motion**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State**: [Zustand](https://github.com/pmndrs/zustand)
- **Date Utilities**: [date-fns](https://date-fns.org/)

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18+)
- npm / yarn / pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd todo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 🏗️ Architecture

The project follows a component-based architecture with separated concerns:
- `/src/components`: UI components (TodoItem, TodoInput, etc.)
- `/src/store`: Global state management logic.
- `/src/types`: TypeScript definitions.
- `/src/utils`: Helper functions and Tailwind utilities.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
