# Modern Train Tracker

A modern, clean, and intuitive train tracking application similar to "Where Is My Train" but with enhanced user experience and contemporary design.

![Modern Train Tracker](https://via.placeholder.com/800x400/3b82f6/ffffff?text=Modern+Train+Tracker)

## 🚆 Features

### Core Functionality
- **Smart Train Search** - Find trains between any two stations with advanced filtering
- **Live Train Status** - Real-time train location and delay information  
- **PNR Status Check** - Instant ticket confirmation status updates
- **Route Information** - Detailed train schedules and stop information

### Modern UI/UX
- Clean, minimalist design with modern typography
- Responsive layout that works on all devices
- Intuitive search interface with smart suggestions
- Real-time updates with smooth animations
- Accessibility-focused components

## 🛠️ Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom design system
- **Components**: [Headless UI](https://headlessui.com/) + [Lucide Icons](https://lucide.dev/)
- **Development**: ESLint, Prettier, TypeScript strict mode
- **Build Tool**: Next.js built-in bundler with SWC

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js (version 18 or higher) installed on your system:
- [Download Node.js](https://nodejs.org/)
- Check version: `node --version`

### Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd modern-train-tracker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Build the application
npm run build

# Start the production server
npm run start
```

## 📁 Project Structure

```
modern-train-tracker/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── TrainSearch.tsx # Main search interface
│   │   └── QuickActions.tsx # PNR and live status widgets
│   ├── hooks/              # Custom React hooks
│   ├── pages/              # Next.js pages
│   │   ├── _app.tsx       # App wrapper
│   │   └── index.tsx      # Homepage
│   ├── styles/            # CSS and styling
│   │   └── globals.css    # Global styles with Tailwind
│   ├── types/             # TypeScript type definitions
│   │   └── train.ts       # Train-related interfaces
│   └── utils/             # Utility functions
├── .eslintrc.json         # ESLint configuration
├── .prettierrc            # Prettier configuration
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies and scripts
```

## 🎨 Design System

The app uses a carefully crafted design system with:

- **Primary Colors**: Blue spectrum for trust and reliability
- **Typography**: Inter font family for modern, readable text
- **Components**: Consistent button styles, form inputs, and cards
- **Spacing**: 8px grid system for perfect alignment
- **Shadows**: Subtle elevation for depth and hierarchy

## 🔧 Development Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality  
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run type-check   # Run TypeScript checks
```

## 🚀 Planned Features

### Phase 1 (MVP)
- [x] Basic train search interface
- [x] PNR status checker
- [x] Live train status tracker
- [ ] Integration with railway APIs
- [ ] Search results display
- [ ] Error handling and loading states

### Phase 2 (Enhanced)
- [ ] Train route visualization
- [ ] Seat availability checker
- [ ] Fare calculator
- [ ] Station information
- [ ] Offline support with PWA

### Phase 3 (Advanced)
- [ ] User accounts and favorites
- [ ] Push notifications for delays
- [ ] Journey planning with multiple trains
- [ ] Platform and coach position info
- [ ] Integration with maps for station locations

## 🌐 API Integration

The app is designed to integrate with Indian Railway APIs:
- **IRCTC APIs** for train search and booking data
- **Railway Enquiry APIs** for live status
- **Third-party APIs** like RailwayAPI or similar services

*Note: API integration requires proper authentication and may have usage limits.*

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest) 
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the "Where Is My Train" app
- Design inspiration from modern transportation apps
- Indian Railways for providing public APIs
- Open source community for the amazing tools and libraries

---

**Built with ❤️ for better train travel experiences in India**
