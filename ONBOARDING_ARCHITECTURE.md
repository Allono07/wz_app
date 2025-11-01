# Onboarding Architecture Diagram

## Component Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                        routes.js                             │
│  (Navigation Stack - Defines all app screens)               │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ├──> SplashScreen
                         │         │
                         │         ├─ checks userId
                         │         ├─ checks hasSeenOnboarding (via OnboardingService)
                         │         │
                         │         └─ navigates to:
                         │              ├─> Home (if userId exists)
                         │              ├─> OnboardingScreen (if !hasSeenOnboarding)
                         │              └─> Initial (if hasSeenOnboarding)
                         │
                         └──> OnboardingScreen (Container)
                                   │
                                   ├─ manages state (currentStep)
                                   ├─ manages navigation logic
                                   ├─ uses OnboardingService
                                   │   └─ setOnboardingCompleted()
                                   │
                                   └─ renders OnboardingComponent
                                             │
                                             ├─ receives props:
                                             │   ├─ currentStep
                                             │   ├─ totalSteps
                                             │   ├─ title
                                             │   ├─ subtitle
                                             │   ├─ images
                                             │   ├─ onSkip callback
                                             │   └─ onNext callback
                                             │
                                             └─ renders UI:
                                                 ├─ Skip button
                                                 ├─ Images
                                                 ├─ Title & Subtitle
                                                 ├─ Dots indicator
                                                 └─ Next button
```

## Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    onboardingConfig.js                       │
│  (Configuration Layer - Single Source of Truth)             │
│                                                              │
│  • ONBOARDING_SCREENS (array of screen data)               │
│  • TOTAL_ONBOARDING_STEPS                                  │
│  • ONBOARDING_STORAGE_KEY                                  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ imports
                         ↓
┌─────────────────────────────────────────────────────────────┐
│              OnboardingScreen (Container)                    │
│  (Business Logic Layer)                                     │
│                                                              │
│  • Gets screen data from config                             │
│  • Manages currentStep state                                │
│  • Handles navigation between steps                         │
│  • Calls OnboardingService on completion                    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ passes data via props
                         ↓
┌─────────────────────────────────────────────────────────────┐
│            OnboardingComponent (Presentation)                │
│  (UI Layer - Pure Presentation)                             │
│                                                              │
│  • Renders UI based on props                                │
│  • Calls callbacks on user interaction                      │
│  • No business logic                                        │
└─────────────────────────────────────────────────────────────┘
```

## Storage Flow

```
┌─────────────────────────────────────────────────────────────┐
│                  OnboardingService                           │
│  (Storage Abstraction Layer)                                │
│                                                              │
│  Methods:                                                   │
│  • hasCompletedOnboarding() → Promise<boolean>             │
│  • setOnboardingCompleted() → Promise<void>                │
│  • resetOnboarding() → Promise<void>                       │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ uses
                         ↓
┌─────────────────────────────────────────────────────────────┐
│               AsyncStorage (React Native)                    │
│  (Persistent Storage)                                       │
│                                                              │
│  Key: 'hasSeenOnboarding'                                  │
│  Value: 'true' | null                                      │
└─────────────────────────────────────────────────────────────┘
```

## SOLID Principles Mapping

```
┌──────────────────────────────────────────────────────────────┐
│  Single Responsibility Principle (SRP)                       │
├──────────────────────────────────────────────────────────────┤
│  OnboardingComponent     → UI Rendering only                │
│  OnboardingScreen        → Business logic only              │
│  onboardingConfig.js     → Data management only             │
│  OnboardingService       → Storage operations only          │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│  Open/Closed Principle (OCP)                                 │
├──────────────────────────────────────────────────────────────┤
│  Add new screens → Just update ONBOARDING_SCREENS array     │
│  No need to modify existing component code                  │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│  Liskov Substitution Principle (LSP)                         │
├──────────────────────────────────────────────────────────────┤
│  OnboardingService methods can be mocked                     │
│  Components follow predictable prop interfaces              │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│  Interface Segregation Principle (ISP)                       │
├──────────────────────────────────────────────────────────────┤
│  Components receive only props they need                     │
│  Clean separation of concerns                                │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│  Dependency Inversion Principle (DIP)                        │
├──────────────────────────────────────────────────────────────┤
│  Components depend on props (abstraction)                    │
│  Storage abstracted via OnboardingService                    │
│  Easy to swap implementations                                │
└──────────────────────────────────────────────────────────────┘
```

## User Journey Flow

```
User Opens App
      ↓
SplashScreen Loads
      ↓
Check AsyncStorage
      │
      ├─> userId exists? ──YES──> Go to Home
      │                            (User logged in)
      │
      └─> NO
          │
          ├─> hasSeenOnboarding? ──YES──> Go to Initial Screen
          │                                (Returning user)
          │
          └─> NO
              │
              ↓
        Show OnboardingScreen
              │
              ├─> Step 1: "Find Your Forever Friend"
              ├─> Step 2: "Endless Love Through Adoptions"
              └─> Step 3: "Digital Health Documentation"
                    │
                    ├─> User taps "Skip" ──────┐
                    │                            │
                    └─> User completes Step 3 ──┘
                                                 │
                                                 ↓
                              Save hasSeenOnboarding = true
                                                 │
                                                 ↓
                                      Navigate to Initial Screen
```

## File Structure Tree

```
whizkerz/
├── routes.js (Modified - Added OnboardingScreen route)
│
└── src/
    ├── components/
    │   ├── Onboarding/ (NEW)
    │   │   ├── index.js (NEW - Presentational Component)
    │   │   ├── onboardingConfig.js (NEW - Configuration)
    │   │   └── README.md (NEW - Documentation)
    │   │
    │   └── SplashScreen/
    │       └── index.js (Modified - Added onboarding check)
    │
    ├── containers/
    │   └── Onboarding/ (NEW)
    │       └── index.js (NEW - Container Component)
    │
    ├── utils/
    │   └── onboardingService.js (NEW - Storage Service)
    │
    └── constants/
        ├── colours.js (Existing - Used for styling)
        └── fonts.js (Existing - Used for typography)
```

## State Management

```
OnboardingScreen State:
{
  currentStep: 1 | 2 | 3
}

AsyncStorage State:
{
  "hasSeenOnboarding": "true" | null
}

Navigation State:
• SplashScreen (initial)
    ↓
• OnboardingScreen (if !hasSeenOnboarding)
    ↓
• Initial (after onboarding completion)
```

## Props Flow

```
OnboardingScreen (Container)
        │
        └─> Extracts from config:
            • ONBOARDING_SCREENS[currentStep - 1]
            • TOTAL_ONBOARDING_STEPS
        │
        └─> Passes to OnboardingComponent:
            │
            ├─> currentStep: number
            ├─> totalSteps: number  
            ├─> title: string
            ├─> subtitle: string
            ├─> images: array
            ├─> onSkip: function
            └─> onNext: function
```
