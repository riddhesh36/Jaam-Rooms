# Jam Rooms

A minimal grayscale web experience for joining & creating Spotify Jam rooms.

## Features

- 🎵 Real-time collaborative music listening
- 🎨 Minimal grayscale UI with genre-based accent colors
- ✨ Smooth animations and transitions
- 🔐 Secure authentication with Kinde
- 📱 Responsive design
- 🎯 Onboarding flow for new users
- 🚫 Restricted mode for non-premium users

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Authentication:** Kinde Auth
- **Font:** Manrope

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Kinde account (for authentication)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Jams
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Fill in your Kinde credentials in `.env.local`:
```
KINDE_SITE_URL=http://localhost:3000
KINDE_POST_LOGOUT_REDIRECT_URL=http://localhost:3000
KINDE_POST_LOGIN_REDIRECT_URL=http://localhost:3000/dashboard
KINDE_CLIENT_ID=0ab2f56bd6bc47faa067515716be0eea
KINDE_CLIENT_SECRET=hRjdUVLTevyu7HjrRSNVOxFUuTm31CU447TfWUlaYH21C7eb0i
```


5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
jams/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Protected routes
│   └── (public)/          # Public routes
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── layout/           # Layout components
│   ├── onboarding/       # Onboarding flow
│   ├── rooms/            # Room-related components
│   └── animations/       # Animation components
├── lib/                  # Utilities and configs
├── hooks/                # Custom React hooks
├── types/                # TypeScript types
└── public/               # Static assets
```

## Design System

### Colors

**Grayscale Palette:**
- `#FFFFFF` - Background Light
- `#FAFAFA` - Cards
- `#F5F5F5` - Card Backgrounds
- `#DCDCDC` - Strokes
- `#A1A1A1` - Subtext
- `#1C1C1C` - Headings
- `#1A1A1A` - Dark Background

**Accent Colors (by Genre):**
- Chill: `#5E81FF`
- Party: `#FF4D6D`
- Hip-Hop: `#FFD039`
- Lo-fi: `#8A5EFF`

### Typography

- **Font:** Manrope
- **H1:** 48px Semi-bold
- **H2:** 32px Semi-bold
- **H3:** 20px Medium
- **Body:** 16px Regular

## Features Overview

### Landing Page
- Hero section with animated waveform
- How It Works section
- Features list
- Popular rooms preview

### Authentication
- Kinde Auth integration
- Login/logout flow
- Protected routes

### Onboarding
- 3-step modal flow
- Name collection
- Nickname selection
- Spotify Premium check

### Dashboard
- Rooms grid with staggered animations
- Room cards with genre icons
- Favorite functionality
- User count display

### Room Creation
- Form with room name, Jam link, genre, moods
- Success animation
- Redirect to room details

### Room Details
- Room information display
- Jam link with copy functionality
- Live listeners list
- Playlist preview with shimmer animation

### Restricted Mode
- Message for non-premium users
- Playlist exploration
- Premium upgrade link

## Development

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Environment Variables

See `.env.local.example` for required environment variables.

## License

MIT

## Built With

- ❤️ for music lovers

