# Community Alert System - Web Application

A modern web application for community-based alert management and communication, built with React, TypeScript, and Tailwind CSS. This is a complete conversion of the iOS SwiftUI app to a responsive web interface.

## 🚀 Features

### 🗺️ Interactive Map
- Real-time alert visualization with color-coded markers
- Filter alerts by severity (Low/Medium/High/Severe) and type
- Click markers to view alert details
- Floating action button for quick alert creation
- Responsive map interface with OpenStreetMap tiles

### 📢 Alert Management
- **4-Step Creation Flow:**
  1. Select alert type (8 categories)
  2. Choose location on interactive map
  3. Enter details and severity
  4. Review and submit
- Detailed alert view with map preview
- Mark alerts as resolved
- Report false alerts
- Get directions to alert locations
- Verification system for severe alerts

### 👥 Communities
- Browse and join communities
- View community details and member counts
- Thread-based discussions
- Real-time style chat interface
- Create new discussion threads
- Send and receive messages

### 🛡️ Moderator Dashboard
- **Reports Tab:** Review and handle user reports
- **Verification Tab:** Verify severe alerts before public display
- **Activity Tab:** Track all moderator actions
- Expandable report cards
- Approve/reject workflow

### 👤 User Profile
- View personal statistics
- Alert history (active and resolved)
- Community memberships
- Settings and preferences

### ⚙️ Settings
- Notification preferences
- Theme selector (Light/Dark mode)
- Location settings
- Privacy controls
- Account information

## 🛠️ Technology Stack

- **Framework:** React 18
- **Language:** TypeScript (strict mode)
- **Routing:** React Router DOM v6
- **State Management:** Zustand
- **Styling:** Tailwind CSS
- **Mapping:** React Leaflet
- **Icons:** Lucide React
- **Date Handling:** date-fns
- **Build Tool:** Vite

## 📦 Installation

```bash
# Navigate to the project directory
cd community-alert-web

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Demo Accounts

### Regular User
- **Email:** john@example.com
- **Password:** any password works (demo mode)
- Can create alerts, join communities, participate in discussions

### Moderator
- **Email:** jane@example.com
- **Password:** any password works (demo mode)
- Has access to moderator dashboard
- Can verify severe alerts and handle reports

## 🗂️ Project Structure

```
src/
├── types/              # TypeScript interfaces and enums
│   ├── alert.ts
│   ├── user.ts
│   ├── community.ts
│   ├── chat.ts
│   ├── report.ts
│   ├── enums.ts
│   └── index.ts
├── stores/             # Zustand state management
│   ├── authStore.ts
│   ├── dataStore.ts
│   └── notificationStore.ts
├── services/           # Business logic
│   └── MockDataService.ts
├── components/         # Reusable UI components
│   ├── Button.tsx
│   ├── Badge.tsx
│   ├── TextField.tsx
│   ├── AlertCard.tsx
│   ├── CommunityCard.tsx
│   ├── ChatBubble.tsx
│   ├── LoadingSpinner.tsx
│   ├── EmptyState.tsx
│   └── AlertMarker.tsx
├── pages/              # Route components
│   ├── auth/
│   │   ├── WelcomeView.tsx
│   │   ├── LoginView.tsx
│   │   └── SignupView.tsx
│   ├── map/
│   │   └── MapView.tsx
│   ├── alerts/
│   │   ├── AddAlertView.tsx
│   │   ├── AlertDetailView.tsx
│   │   ├── AlertTypeSelectionStep.tsx
│   │   ├── LocationSelectionStep.tsx
│   │   ├── AlertDetailsStep.tsx
│   │   └── ReviewStep.tsx
│   ├── communities/
│   │   ├── CommunitiesListView.tsx
│   │   ├── CommunityDetailView.tsx
│   │   └── ThreadDetailView.tsx
│   ├── moderator/
│   │   ├── ModeratorDashboardView.tsx
│   │   ├── ReportsListView.tsx
│   │   ├── VerificationQueueView.tsx
│   │   └── ActivityLogView.tsx
│   ├── profile/
│   │   ├── ProfileView.tsx
│   │   └── SettingsView.tsx
│   └── MainLayout.tsx
├── hooks/              # Custom React hooks
│   ├── useAuth.ts
│   └── useGeolocation.ts
├── lib/                # Utilities
│   ├── constants.ts
│   └── utils.ts
├── App.tsx             # Main app with routing
└── main.tsx            # Entry point
```

## 🎨 Design System

### Colors
- **Primary:** #007AFF (Blue)
- **Success:** #34C759 (Green)
- **Warning:** #FF9500 (Orange)
- **Danger:** #FF3B30 (Red)

### Typography
- System fonts with fallbacks
- Clear visual hierarchy
- Responsive text sizes

### Components
- Card-based layouts with shadows
- Consistent padding (4px/8px/16px/24px/32px scale)
- Smooth transitions and hover effects
- Full dark mode support
- Mobile-first responsive design

### Breakpoints
- **Mobile:** < 640px (single column, bottom tabs)
- **Tablet:** 640px - 1024px (two columns)
- **Desktop:** > 1024px (sidebar navigation, multi-column)

## 📱 Responsive Design

- **Desktop:** Sidebar navigation, multi-column layouts
- **Tablet:** Optimized two-column layouts
- **Mobile:** Bottom tab bar, single column, touch-optimized

## 🧪 Mock Data

The app includes comprehensive mock data:
- **10 Users** (8 regular, 2 moderators)
- **5 Communities** (various themes)
- **12 Alerts** (mixed severities, locations in San Francisco)
- **5 Chat Threads**
- **11 Chat Messages**
- **2 Reports** (1 pending, 1 approved)

All data resets on page refresh (no backend persistence).

## 🔐 Authentication

- Mock authentication system
- Login with any demo account email
- Signup creates new user in memory
- Role-based access control (User/Moderator)
- Protected routes require authentication

## 🗺️ Mapping

- **Library:** React Leaflet
- **Tiles:** OpenStreetMap (free, no API key needed)
- **Features:**
  - Custom markers with severity color coding
  - Click interactions
  - Popups with alert previews
  - Location selection for new alerts
  - User location support (browser geolocation)

## 🌍 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚠️ Limitations (Demo Version)

- No backend API (all data in memory)
- No real authentication (mock system)
- No data persistence (resets on refresh)
- No real-time updates
- No push notifications
- No photo uploads
- Mock geolocation (defaults to San Francisco)

## 🚀 Future Enhancements

- Backend API integration (Node.js/Express)
- Real database (PostgreSQL/MongoDB)
- WebSocket for real-time updates
- Image upload functionality
- Email notifications
- Advanced search and filtering
- Analytics dashboard
- PWA capabilities

## 📝 Key User Flows

### Viewing Alerts
1. Navigate to Map view
2. See color-coded markers
3. Click marker to view preview
4. Tap preview for full details

### Creating an Alert
1. Click + FAB on map
2. Select alert type
3. Choose location on map
4. Enter details and severity
5. Review and submit

### Joining a Community
1. Navigate to Communities tab
2. Browse communities
3. Click community card
4. Click Join button
5. View threads and participate

### Moderating (Moderators Only)
1. Navigate to Moderator tab
2. Select Reports or Verification
3. Review pending items
4. Approve/reject or verify
5. View activity log

## 🎓 Learning Objectives

This project demonstrates:
- Modern React architecture with TypeScript
- State management with Zustand
- React Router v6 navigation
- Tailwind CSS styling
- Component composition
- Custom hooks
- Protected routes
- Role-based access
- Responsive design
- Dark mode implementation

## 📄 License

This is a demo project created for educational purposes.

## 🤝 Contributing

This is a school project and not open for contributions.

## 📧 Contact

For questions about this project, please contact through your institution's channels.

---

**Note:** This is a frontend demo with mock data. All functionality is simulated client-side. No data is sent to any server or persisted between sessions.
