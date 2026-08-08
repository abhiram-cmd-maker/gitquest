#  GitQuest — Open Source Contribution Finder

> Discover curated, beginner-friendly GitHub issues tailored to your tech stack with smart difficulty estimation and resolution time predictions.

![GitQuest Preview](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GitHub API](https://img.shields.io/badge/GitHub%20REST%20API-v3-181717?style=for-the-badge&logo=github&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

##  Problem Solved

Every developer wants to contribute to open-source software to build real-world experience, but faces two common hurdles:
1. **Difficulty finding relevant issues** matching their specific skill set (React, Python, TypeScript, Rust, Go, etc.).
2. **Estimating effort**: Knowing whether a "good first issue" is actually a 20-minute fix or a complex multi-week discussion.

**GitQuest** solves this by aggregating open issues from GitHub, predicting issue difficulty and resolution time using a custom complexity heuristic, and providing 1-click maintainer PR comment generators.

---

##  Key Features

-  **Skill-Based Issue Filtering**: Filter issues instantly by technology tags (React, TypeScript, Python, Rust, Go, Vue, Node.js, C++).
-  **Smart Difficulty Estimator**: Analyzes label sentiment, comment count depth, code block traces, and repository stargazers to output score ratings (1-5★) and resolution time estimates (`~15-30m`, `~45m`, `~1-2h`, `~3h+`).
-  **GitHub PAT Integration**: Supports optional Personal Access Token (PAT) configuration to raise GitHub API rate limits to 5,000 req/hr, with automatic fallback protection.
-  **1-Click Setup & PR Helpers**:
  - Auto-generated `git clone` commands ready to paste into terminal.
  - Maintainer assignment comment template generator.
-  **Saved Contributions Board**: Bookmark issues to browser `localStorage` and track contribution progress (*Saved* → *Working On It* → *PR Submitted* → *Merged*).
-  **Modern Cyberpunk UI**: Sleek dark glassmorphic interface with micro-animations and skeleton loading shimmers.

---

##  Tech Stack

- **Frontend Core**: React 18, JSX
- **Build Tool**: Vite 5
- **Icons**: Lucide React
- **Styling**: Modern Vanilla CSS with CSS Variables & Glassmorphism design system
- **API Integration**: GitHub REST API (`/search/issues`)

---

##  Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/open-source-contribution-finder.git
   cd open-source-contribution-finder
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open your browser 
   
'https://gitquest-ten.vercel.app/'


##  Screenshots & Demo

<img width="1908" height="900" alt="Screenshot 2026-08-08 105508" src="https://github.com/user-attachments/assets/cd5ea4e9-0cd8-45fa-a591-2bb45dbb3da9" />
<img width="1918" height="902" alt="Screenshot 2026-08-08 105540" src="https://github.com/user-attachments/assets/4f345cb1-3fa7-4264-b0a3-00c9cd2d420c" />



---

##  License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
"# gitquest" 
