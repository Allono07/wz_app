# Onboarding Quick Reference Guide

## Quick Start

### Test the Onboarding Flow

#### Reset Onboarding (Show it again)
```javascript
// In terminal or React Native Debugger console
import OnboardingService from './src/utils/onboardingService';
await OnboardingService.resetOnboarding();
// Then restart the app
```

#### Skip Onboarding (Mark as complete)
```javascript
import OnboardingService from './src/utils/onboardingService';
await OnboardingService.setOnboardingCompleted();
// Then restart the app
```

## Common Tasks

### 1. Add a New Onboarding Screen

**File**: `src/components/Onboarding/onboardingConfig.js`

```javascript
export const ONBOARDING_SCREENS = [
  // ... existing screens
  {
    id: 4, // Increment the ID
    title: 'Your New Feature Title',
    subtitle: 'Description of your new feature',
    images: [
      {
        source: YOUR_IMAGE_CONSTANT, // from src/assets/images/index.js
        style: { top: 40, left: 30 } // Position the image
      }
    ]
  }
];
```

### 2. Change Onboarding Colors

**File**: `src/components/Onboarding/index.js`

```javascript
const styles = StyleSheet.create({
  // Primary button color
  nextButton: {
    backgroundColor: colours.teal, // Change this
    // ...
  },
  
  // Active dot color
  dotActive: {
    backgroundColor: colours.black, // Change this
    // ...
  },
  
  // Background color
  container: {
    backgroundColor: colours.white, // Change this
    // ...
  },
});
```

### 3. Change Navigation After Onboarding

**File**: `src/containers/Onboarding/index.js`

```javascript
navigateToNext = () => {
  // Change 'Initial' to your desired screen name
  this.props.navigation.replace('YourScreenName');
};
```

### 4. Modify Skip Button Behavior

**File**: `src/containers/Onboarding/index.js`

```javascript
handleSkip = () => {
  // Option 1: Complete onboarding and navigate (current)
  this.completeOnboarding();
  
  // Option 2: Navigate without marking complete
  this.navigateToNext();
  
  // Option 3: Show confirmation dialog
  Alert.alert(
    'Skip Onboarding?',
    'You can always view this later in settings',
    [
      { text: 'Cancel' },
      { text: 'Skip', onPress: () => this.completeOnboarding() }
    ]
  );
};
```

### 5. Add Analytics Tracking

**File**: `src/containers/Onboarding/index.js`

```javascript
handleNext = () => {
  const { currentStep } = this.state;
  
  // Track which step user is on
  console.log(`Onboarding Step ${currentStep} completed`);
  // Or use your analytics service:
  // Analytics.track('OnboardingStepCompleted', { step: currentStep });
  
  if (currentStep < TOTAL_ONBOARDING_STEPS) {
    this.setState({ currentStep: currentStep + 1 });
  } else {
    // Track completion
    console.log('Onboarding completed');
    // Analytics.track('OnboardingCompleted');
    this.completeOnboarding();
  }
};
```

## Troubleshooting

### Onboarding Not Showing

**Check 1**: User might already be logged in
```javascript
// Clear user session
await AsyncStorage.removeItem('userId');
await AsyncStorage.removeItem('sessionid');
```

**Check 2**: Onboarding might be marked complete
```javascript
// Reset onboarding flag
import OnboardingService from './src/utils/onboardingService';
await OnboardingService.resetOnboarding();
```

**Check 3**: Check SplashScreen navigation logic
```javascript
// In src/components/SplashScreen/index.js
// Add console logs to debug:
console.log('UserId:', userId);
console.log('HasSeenOnboarding:', hasSeenOnboarding);
```

### Images Not Displaying

**Check 1**: Ensure images are imported in `src/assets/images/index.js`
```javascript
export const YOUR_IMAGE = require('./your-image.png');
```

**Check 2**: Use the imported constant in config
```javascript
import { YOUR_IMAGE } from '../../assets/images';

images: [
  {
    source: YOUR_IMAGE, // Not require() here
    style: { top: 40, left: 30 }
  }
]
```

**Check 3**: Check image positioning
```javascript
// Images use absolute positioning
// Adjust top, left, right values:
style: { 
  top: 40,    // Distance from top
  left: 30,   // Distance from left
  // OR
  right: 30,  // Distance from right
}
```

### Navigation Not Working

**Check**: Ensure screen is registered in routes.js
```javascript
// In routes.js
<Stack.Screen
  name="OnboardingScreen"
  options={{ headerShown: false, gestureEnabled: false }}
  component={OnboardingScreen}
/>
```

## Code Snippets

### Get Onboarding Status Anywhere in App
```javascript
import OnboardingService from '../utils/onboardingService';

const checkStatus = async () => {
  const hasCompleted = await OnboardingService.hasCompletedOnboarding();
  console.log('Has completed onboarding:', hasCompleted);
};
```

### Show Onboarding Again (e.g., in Settings)
```javascript
import OnboardingService from '../utils/onboardingService';

const showOnboardingAgain = async () => {
  await OnboardingService.resetOnboarding();
  // Navigate to onboarding
  navigation.navigate('OnboardingScreen');
};
```

### Custom Onboarding Based on User Type
```javascript
// In onboardingConfig.js
export const ADOPTER_ONBOARDING = [
  // Screens for pet adopters
];

export const GIVER_ONBOARDING = [
  // Screens for pet givers
];

// In OnboardingScreen container
const userType = await AsyncStorage.getItem('userType');
const screens = userType === 'adopter' 
  ? ADOPTER_ONBOARDING 
  : GIVER_ONBOARDING;
```

## File Locations Quick Reference

| File | Purpose | Edit When |
|------|---------|-----------|
| `src/components/Onboarding/index.js` | UI Component | Change styling |
| `src/components/Onboarding/onboardingConfig.js` | Screen Data | Add/edit screens |
| `src/containers/Onboarding/index.js` | Business Logic | Change behavior |
| `src/utils/onboardingService.js` | Storage Service | Change storage logic |
| `src/components/SplashScreen/index.js` | Entry Point | Change initial routing |
| `routes.js` | Navigation | Add/modify routes |

## Testing Checklist

- [ ] Onboarding shows for first-time users
- [ ] Onboarding doesn't show for returning users
- [ ] Skip button works and saves flag
- [ ] Next button advances through steps
- [ ] Last step completes and navigates
- [ ] Back button disabled on Android
- [ ] Images display correctly
- [ ] Text is readable on all screens
- [ ] Dots indicator updates correctly
- [ ] Navigation flows correctly after completion

## Performance Tips

1. **Optimize Images**: Use appropriately sized images (max 200x200px for onboarding)
2. **Lazy Load**: Images are loaded when component mounts (already implemented)
3. **Avoid Re-renders**: Component updates only when props change (already implemented)
4. **Memory Management**: Component cleans up properly on unmount (already implemented)

## Accessibility Tips

1. **Add accessibilityLabel** to buttons:
```javascript
<TouchableOpacity 
  accessibilityLabel="Skip onboarding"
  accessibilityHint="Skips the introduction and goes to main screen"
>
```

2. **Use sufficient color contrast**:
- Text on background should be 4.5:1 ratio minimum
- Current implementation uses black text on white (21:1 ratio ✓)

3. **Support VoiceOver/TalkBack**:
```javascript
<Text 
  accessible={true}
  accessibilityRole="header"
>
  {title}
</Text>
```

## Environment Variables

Currently using AsyncStorage key:
```javascript
ONBOARDING_STORAGE_KEY = 'hasSeenOnboarding'
```

To use environment variables:
1. Install `react-native-config`
2. Update onboardingConfig.js:
```javascript
import Config from 'react-native-config';
export const ONBOARDING_STORAGE_KEY = Config.ONBOARDING_KEY;
```

## Debugging Commands

```bash
# Clear all AsyncStorage (use with caution)
# In React Native Debugger console:
AsyncStorage.clear()

# View all AsyncStorage keys
AsyncStorage.getAllKeys().then(keys => console.log(keys))

# Get specific value
AsyncStorage.getItem('hasSeenOnboarding').then(val => console.log(val))

# Reload app
# Press 'r' in Metro bundler
# Or shake device and select 'Reload'
```

## Best Practices

1. ✅ Keep onboarding concise (3-4 screens max)
2. ✅ Allow users to skip
3. ✅ Use visuals to explain features
4. ✅ Test on different screen sizes
5. ✅ Make text scannable (short titles, clear subtitles)
6. ✅ Save progress (already implemented)
7. ✅ Don't block critical functionality
8. ✅ Make it engaging but quick

## Related Components

- **SplashScreen**: Entry point that checks onboarding status
- **Initial**: Screen shown after onboarding
- **IntroScreen**: Different from onboarding (for registration flow)

## Questions?

Refer to:
1. `src/components/Onboarding/README.md` - Full documentation
2. `ONBOARDING_IMPLEMENTATION.md` - Implementation details
3. `ONBOARDING_ARCHITECTURE.md` - Architecture diagrams
4. Inline code comments in each file
