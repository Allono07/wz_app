# Onboarding Feature

## Overview
This onboarding feature provides a smooth introduction for new users of the Whizkerz app. It follows SOLID principles and React Native best practices.

## Architecture

### SOLID Principles Implementation

1. **Single Responsibility Principle (SRP)**
   - `OnboardingComponent`: Only handles UI presentation
   - `OnboardingScreen` (Container): Only handles business logic and state
   - `onboardingConfig.js`: Only manages configuration data
   - `OnboardingService`: Only handles storage operations

2. **Open/Closed Principle (OCP)**
   - Easy to extend with new onboarding screens by adding to `ONBOARDING_SCREENS` array
   - No need to modify existing code to add new features

3. **Liskov Substitution Principle (LSP)**
   - Component props are properly typed and documented
   - Services can be easily mocked for testing

4. **Interface Segregation Principle (ISP)**
   - Clean separation between presentation and business logic
   - Each function has a specific, focused purpose

5. **Dependency Inversion Principle (DIP)**
   - Components depend on props/abstractions, not concrete implementations
   - Service layer abstracts storage operations

## File Structure

```
src/
├── components/
│   └── Onboarding/
│       ├── index.js              # Presentational component
│       └── onboardingConfig.js   # Configuration data
├── containers/
│   └── Onboarding/
│       └── index.js              # Container with business logic
└── utils/
    └── onboardingService.js      # Storage service
```

## Components

### OnboardingComponent
**Location**: `src/components/Onboarding/index.js`

Presentational component that renders the onboarding UI.

**Props**:
- `currentStep` (number): Current onboarding step
- `totalSteps` (number): Total number of onboarding steps
- `title` (string): Screen title
- `subtitle` (string): Screen description
- `images` (array): Array of image objects with source and style
- `onSkip` (function): Callback for skip action
- `onNext` (function): Callback for next/done action

### OnboardingScreen (Container)
**Location**: `src/containers/Onboarding/index.js`

Container component that manages onboarding state and business logic.

**Features**:
- Manages current step state
- Handles navigation between steps
- Marks onboarding as complete
- Prevents back navigation during onboarding (Android)

### OnboardingService
**Location**: `src/utils/onboardingService.js`

Service class for managing onboarding storage operations.

**Methods**:
- `hasCompletedOnboarding()`: Check if user has completed onboarding
- `setOnboardingCompleted()`: Mark onboarding as completed
- `resetOnboarding()`: Reset onboarding status (for testing)

## Configuration

### onboardingConfig.js
**Location**: `src/components/Onboarding/onboardingConfig.js`

Contains all onboarding screen data.

**Configuration Object**:
```javascript
{
  id: 1,
  title: 'Screen Title',
  subtitle: 'Screen Description',
  images: [
    {
      source: IMAGE_SOURCE,
      style: { top: 0, left: 20 }
    }
  ]
}
```

**Adding New Screens**:
Simply add a new object to the `ONBOARDING_SCREENS` array. The system will automatically adjust.

## Flow

1. **SplashScreen** checks if user has completed onboarding using `OnboardingService`
2. If not completed, navigate to **OnboardingScreen**
3. User can:
   - Skip onboarding (goes directly to Initial screen)
   - Navigate through steps using Next button
   - Complete all steps (automatically goes to Initial screen)
4. Once completed, flag is saved and user won't see onboarding again

## Navigation Flow

```
SplashScreen
    ├─> (userId exists) ──> Home
    ├─> (no onboarding) ──> OnboardingScreen ──> Initial
    └─> (has onboarding) ──> Initial
```

## Testing the Feature

### Test First-Time User Experience
```javascript
// In React Native Debugger or terminal
import OnboardingService from './src/utils/onboardingService';

// Reset onboarding to test first-time experience
OnboardingService.resetOnboarding();
```

### Test Returning User Experience
```javascript
// Onboarding will be automatically marked complete after first completion
// Or manually set:
OnboardingService.setOnboardingCompleted();
```

## Customization

### Changing Images
Update the images array in `onboardingConfig.js`:
```javascript
images: [
  {
    source: require('../../assets/images/your-image.png'),
    style: { top: 20, left: 40 }
  }
]
```

### Changing Colors
Colors are defined in `src/constants/colours.js`. Key colors used:
- `colours.teal`: Primary button color
- `colours.white`: Background color
- `colours.black`: Text color

### Changing Text
Update the `title` and `subtitle` in `onboardingConfig.js`.

### Changing Number of Steps
Add or remove items from the `ONBOARDING_SCREENS` array. The dots indicator will automatically adjust.

## Storage Key
The onboarding completion status is stored in AsyncStorage with the key: `hasSeenOnboarding`

## Future Enhancements

1. **Analytics**: Track which screens users skip most often
2. **A/B Testing**: Test different onboarding flows
3. **Localization**: Support multiple languages
4. **Animation**: Add smooth transitions between screens
5. **Interactive Elements**: Add interactive tutorials or gestures

## Dependencies
- `@react-native-async-storage/async-storage`: For persistent storage
- `react-native`: Core framework
- Existing app constants (colours, fonts)

## Notes
- Onboarding is skipped for users who are already logged in
- Back button is disabled during onboarding on Android
- Skip and Next buttons are clearly visible
- Responsive design works on different screen sizes
