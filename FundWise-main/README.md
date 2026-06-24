# FundLingo

    Gamified mutual funds learning app built with React Native + Expo and TypeScript. The app guides users through worlds and levels, mixes lessons with quizzes and mini-games, and includes calculators and market simulations to make concepts stick.

    ## Tech Stack
    - TypeScript
    - React Native (Expo SDK 54)
    - React Navigation
    - Zustand
    - TanStack Query (React Query)
    - React Hook Form
    - Zod
    - Supabase JS
    - React Native Paper

    ## Project Structure
    ```
    FundWise/
    ├── src/
    ├── components/           # Reusable UI components
    ├── navigation/           # Navigation configs and types
    ├── screens/              # App screens
    ├── store/                # Zustand stores
    ├── types/                # TypeScript types
    ├── hooks/                # Custom React hooks
    ├── utils/                # Utility helpers
    ├── photos/               # Static assets
    ├── supabase/             # Supabase configs/migrations
    ├── App.tsx               # App entry
    └── package.json
    ```

    ## Getting Started
    ```bash
    npm install

    # Run the Expo dev server
    npm start

    # Run on Android / iOS / Web
    npm run android
    npm run ios
    npm run web
    ```

    ## Environment
    - Copy `.env.example` to `.env` and fill in required values (Supabase keys, endpoints).

    ## Features
    - Educational onboarding with knowledge assessment
    - Worlds/levels learning journey
    - Interactive lessons with quizzes and mini-games
    - SIP calculator and related financial tools
    - Market events simulator
    - Virtual portfolio tracking
    - News feed and summaries
    - Profile progress, trophies, and achievements

    ## Architecture Notes
    - Type-safe navigation with centralized param definitions
    - Client state in Zustand, server state in TanStack Query
    - Zod schemas for runtime validation

    ## Target Audience
    Indian users aged 15-35 learning mutual funds before investing.

    ## Disclaimer
    Educational app only. No investment advice or fund recommendations.

    ## License
    Private - All rights reserved
