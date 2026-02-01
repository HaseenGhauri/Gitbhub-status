# GitHub Status Monitor 🚦

A real-time monitoring dashboard for GitHub's service status, built with vanilla JavaScript and a sleek industrial aesthetic.

![GitHub Status Monitor](https://img.shields.io/badge/status-active-success.svg)
![JavaScript](https://img.shields.io/badge/javascript-ES6+-yellow.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🎯 Overview

GitHub Status Monitor is a web application that provides real-time status updates for GitHub's various services including Git Operations, API Requests, Pull Requests, Actions, Pages, and more. The app scrapes data from GitHub's official Status API and presents it in an easy-to-understand, visually striking interface.

## ✨ Features

### Core Functionality

- **Real-Time Status Monitoring**: Displays current operational status for 10+ GitHub services
- **One-Click Refresh**: Fetch the latest status with a single button click
- **Auto-Load**: Automatically fetches status on page load
- **Live API Integration**: Connects to GitHub's official Status API

### Visual Enhancements

- **Status Highlighting**: Non-operational services are visually distinguished with:
  - Color-coded borders (Green/Yellow/Red)
  - Pulsing animations for degraded or critical states
  - Gradient backgrounds for problem areas
- **System Indicator**: Real-time pulse dot showing overall system health
- **Smooth Animations**: Staggered card animations and hover effects
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Services Monitored

- Git Operations
- API Requests
- Webhooks
- Issues
- Pull Requests
- GitHub Actions
- Packages
- GitHub Pages
- Codespaces
- GitHub Copilot

## 🚀 Quick Start

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (to fetch status from GitHub's API)

### Installation

1. **Clone the repository**
 bash
   git clone https://github.com/yourusername/github-status-monitor.git
   cd github-status-monitor

2. **Open the application**
   Simply open `github-status/index.html` in your web browser:
    ```bash
   # On macOS
   open github-status.html
   
   # On Linux
   xdg-open github-status.html
   
   # On Windows
   start github-status.html
   ```

   Or drag and drop the file into your browser window.

### No Build Process Required!

This is a pure HTML/CSS/JavaScript application with no dependencies or build tools needed.

## 💻 Usage

1. **Initial Load**: The app automatically fetches the current status when opened
2. **Manual Refresh**: Click the "GET STATUS" button to retrieve the latest data
3. **Status Interpretation**:
   - **Green (Operational)**: Service is running normally
   - **Yellow (Degraded)**: Service experiencing minor issues
   - **Red (Critical)**: Service experiencing major outage

## 🏗️ Architecture

### Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, animations, grid layout
- **Vanilla JavaScript**: ES6+ features, Fetch API
- **External API**: GitHub Status API (https://www.githubstatus.comapiv2/)

### File Structure


github-status-monitor/
├── github-status/index.html    # Main application file
└── README.md            # This file

### API Endpoints Used

- **Status Endpoint**: `https://www.githubstatus.com/api/v2/status.json`
- **Components Endpoint**: `https://www.githubstatus.com/api/v2/components.json`

## 🎨 Design Philosophy

![alt text](image.png)

The interface uses an **industrial monitoring aesthetic** inspired by system dashboards and control panels:

- **Typography**: JetBrains Mono (monospace) paired with Archivo Black (display)
- **Color Palette**: Dark theme with cyan accents and status-based colors
- **Visual Effects**: Scanline overlay, pulsing animations, gradient highlights
- **Layout**: Clean grid with responsive cards and strategic negative space

## 🔧 Customization

### Changing Colors

Edit the CSS variables in the `:root` selector:

```css
:root {
    --bg-primary: #0d1117;      /* Main background */
    --bg-secondary: #161b22;    /* Card background */
    --text-primary: #c9d1d9;    /* Primary text */
    --operational: #2ea043;     /* Green for operational */
    --degraded: #d29922;        /* Yellow for warnings */
    --critical: #f85149;        /* Red for critical */
    --accent: #58a6ff;          /* Blue accent color */
}
```

### Adding More Components

Modify the `components` array in the JavaScript:

```javascript
const components = [
    { name: 'Your Service', key: 'service_key' },
    // Add more services here
];
```

### Adjusting Animation Speed

Find the animation keyframes and adjust duration values:

```css
@keyframes pulse {
    /* Modify timing here */
}
```

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Ideas for Contributions

- Historical status tracking
- Notification system for status changes
- Additional GitHub services
- Dark/light theme toggle
- Export status reports
- Keyboard shortcuts

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- GitHub for providing the public Status API
- The open-source community for inspiration
- Google Fonts for JetBrains Mono and Archivo Black

## 📞 Contact

- Create an issue for bug reports or feature requests
- Star ⭐ this repository if you find it useful!

## 🔮 Future Enhancements

- [ ] Status change notifications
- [ ] Historical status graphs
- [ ] Custom service monitoring
- [ ] Incident timeline
- [ ] Desktop notifications
- [ ] PWA support for offline access
- [ ] Embed widget for other websites

---


 **Made with ❤️ for the GitHub community**