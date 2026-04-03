![License](https://img.shields.io/badge/License-MIT-green)
![Platform](https://img.shields.io/badge/Platform-Web-blue)
![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![Hosting](https://img.shields.io/badge/Hosted_on-Cloudflare_Pages-F38020?style=flat&logo=cloudflare&logoColor=white)

> A premium, modular interval tracker designed to boost productivity and manage breaks with style.

**FlowBreak** is a modern, dashboard-centric productivity tool that helps you stay in the "flow" by managing deep-work intervals and scheduled breaks. Built with a focus on minimalism and premium aesthetics, it provides real-time feedback, weather integration, and smart work-day management.

## ✨ Features

- 🕒 **Dashboard Layout** - A sophisticated two-column interface designed for maximum screen real estate efficiency.
- 🌦️ **Smart Weather** - Current local weather and shift-end predictions via Open-Meteo.
- 🔔 **Continuity Mode** - Automatically advances between focus and break sessions until your mission is complete or the workday ends.
- 🚀 **Mission Tracking** - Keep your current objective front-and-center.
- 🎨 **Premium UI/UX** - Fully responsive design with glassmorphism, smooth animations, and dark-mode aesthetics.
- 📊 **Stats & Leveling** - Track your focus points and progress from Novice to Master.
- 🌐 **Cloudflare Ready** - Optimized for seamless hosting on Cloudflare Pages.
- 🛠️ **Zero Dependencies** - Pure vanilla JavaScript (ES Modules), HTML5, and CSS3.

### Online Demo
Visit [flowbreak.samseen.dev](https://flowbreak.samseen.dev/) (Replace with your actual URL)

### Local Development

FlowBreak uses ES Modules, so it requires a local web server to run (avoid `file://` protocol due to CORS).

```bash
# Clone the repository
git clone https://github.com/SamSeenX/FlowBreak.git
cd FlowBreak

# Run with npm (standard)
npm start

# OR use npx serve
npx serve .
```

### Core Components

```
FlowBreak/
├── index.html          # Main application structure
├── css/                # Modular CSS architecture
│   ├── base.css        # Reset and core elements
│   ├── card.css        # Main container styles
│   ├── components.css  # Reusable UI components (weather, mission, etc)
│   ├── controls.css    # Buttons and inputs
│   ├── timer.css       # SVG Ring and clock logic
│   └── variables.css   # Dynamic theme tokens
├── js/                 # ES Module logic
│   ├── app.js          # Bootstrapper & entry point
│   ├── timer.js        # Core interval engine
│   ├── weather.js      # Open-Meteo API integration
│   ├── ui.js           # UI state synchronization
│   └── state.js        # Central state management
└── assets/             # Icons and branding
```

### Smart Features

- **Auto-Focus:** Automatically brings the browser window to focus and triggers desktop notifications when an interval ends.
- **Workday Logic:** Intelligent timer that auto-stops when you reach your defined "Off Time" for the day.
- **Customizable Intervals:** Fine-tune focus and break durations via the integrated settings panel.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with ❤️ for the productivity community.
- Weather data provided by [Open-Meteo](https://open-meteo.com/).
- Design inspired by modern Minimalist productivity tools.

## ☕ Support

If you find this project useful:

- ⭐ Star the repository
- ☕ [Buy me a coffee](https://buymeacoffee.com/samseen)

---

Created with ❤️ by [SamSeen](https://samseen.dev)
