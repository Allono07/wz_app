# Feature Flag System - Onboarding Screens

## Overview

The app now supports **two different onboarding flows** controlled by a feature flag:
- **NEW Onboarding**: Modern, step-by-step onboarding with skip functionality
- **OLD Onboarding**: Original IntroScreen with slide-based interface

## How It Works

### Feature Flag Location
**File**: `src/constants/featureFlags.js`

```javascript
export const USE_NEW_ONBOARDING = true; // Toggle this flag
```

### Switching Between Old and New

#### To Use NEW Onboarding (Current Default)
```javascript
// In src/constants/featureFlags.js
export const USE_NEW_ONBOARDING = true;
```

#### To Use OLD Onboarding (Original IntroScreen)
```javascript
// In src/constants/featureFlags.js
export const USE_NEW_ONBOARDING = false;
```

## User Flow

### Flow with NEW Onboarding (USE_NEW_ONBOARDING = true)

```
App Launch
    ↓
SplashScreen
    ↓
├─> Logged in? → Home
└─> Not logged in → Initial Screen
                        ↓
                    "Get Started" button clicked
                        ↓
                    NEW OnboardingScreen
                        ↓
                    (3 steps with images)
                        ↓
                    User completes or skips
                        ↓
                    GetName (Registration)
```

### Flow with OLD Onboarding (USE_NEW_ONBOARDING = false)

```
App Launch
    ↓
SplashScreen
    ↓
├─> Logged in? → Home
└─> Not logged in → Initial Screen
                        ↓
                    "Get Started" button clicked
                        ↓
                    OLD IntroScreen
                        ↓
                    (Slide-based onboarding)
                        ↓
                    User completes
                        ↓
                    GetName (Registration)
```

## Implementation Details

### 1. Initial Screen (Get Started Button)
**File**: `src/components/AuthFlow/initialScreen.js`

The "Get Started" button checks the feature flag:

```javascript
import { USE_NEW_ONBOARDING } from '../../constants/featureFlags';

onPressGetStarted = () => {
  if (USE_NEW_ONBOARDING) {
    this.props.navigation.navigate('OnboardingScreen'); // NEW
  } else {
    this.props.navigation.navigate('IntroScreen'); // OLD
  }
};
```

### 2. NEW Onboarding Screen
**Files**:
- Component: `src/components/Onboarding/index.js`
- Container: `src/containers/Onboarding/index.js`
- Config: `src/components/Onboarding/onboardingConfig.js`

**Features**:
- ✅ 3 customizable steps
- ✅ Skip functionality
- ✅ Visual progress indicator (dots)
- ✅ Next button navigation
- ✅ Modern UI design
- ✅ Navigates to GetName after completion

### 3. OLD Onboarding Screen
**Files**:
- Component: `src/components/Intro/index.js`
- Container: `src/containers/Intro/index.js`

**Features**:
- ✅ Slide-based interface
- ✅ Original design
- ✅ Uses AppIntroSlider library
- ✅ Navigates to GetName after completion

## Navigation Routes

Both screens are registered in `routes.js`:

```javascript
// NEW Onboarding
<Stack.Screen
  name="OnboardingScreen"
  options={{ headerShown: false, gestureEnabled: false }}
  component={OnboardingScreen}
/>

// OLD Onboarding
<Stack.Screen
  name="IntroScreen"
  options={{ headerShown: false }}
  component={IntroScreen}
/>
```

## Key Differences

| Feature | NEW Onboarding | OLD Onboarding |
|---------|----------------|----------------|
| UI Style | Step-by-step with dots | Slide-based carousel |
| Skip Option | ✅ Yes, anytime | ❌ No |
| Progress Indicator | Dots at bottom | Dots from library |
| Images | Positioned absolutely | Background images |
| Navigation | Next button (arrow) | Swipe or button |
| Back Button | Blocked on Android | Default behavior |
| Customization | Easy via config | Requires component edit |

## Configuration

### NEW Onboarding Configuration
**File**: `src/components/Onboarding/onboardingConfig.js`

Easy to customize:

```javascript
export const ONBOARDING_SCREENS = [
  {
    id: 1,
    title: 'Your Title',
    subtitle: 'Your description',
    images: [
      {
        source: YOUR_IMAGE,
        style: { top: 0, left: 20 }
      }
    ]
  },
  // Add more screens...
];
```

### OLD Onboarding Configuration
**File**: `src/components/Intro/index.js`

Screens are hardcoded in render methods:
- `renderStep1()`
- `renderStep2()`
- `renderStep3()`

## Testing

### Test NEW Onboarding
1. Set `USE_NEW_ONBOARDING = true`
2. Restart app
3. Tap "Get Started" on Initial screen
4. Should see modern step-by-step onboarding

### Test OLD Onboarding
1. Set `USE_NEW_ONBOARDING = false`
2. Restart app
3. Tap "Get Started" on Initial screen
4. Should see original slide-based onboarding

### Clear State
```javascript
// In React Native Debugger
import AsyncStorage from '@react-native-async-storage/async-storage';
await AsyncStorage.removeItem('userId');
await AsyncStorage.removeItem('sessionid');
// Restart app
```

## Important Notes

### No Persistent Storage
Unlike the previous implementation, the current setup does NOT save onboarding completion status because:
- Onboarding is triggered by "Get Started" button
- It's part of the registration flow, not a first-time user check
- Users who complete registration won't see it again anyway

### Back Button Behavior
- **NEW Onboarding**: Android back button is disabled during onboarding
- **OLD Onboarding**: Back button works normally

### Where Feature Flag is Used
The feature flag (`USE_NEW_ONBOARDING`) is only checked in ONE place:
- `src/components/AuthFlow/initialScreen.js` - in the `onPressGetStarted()` method

This keeps the implementation simple and maintainable.

## Troubleshooting

### Feature Flag Not Working
1. Check you edited the correct file: `src/constants/featureFlags.js`
2. Save the file
3. Restart the app (Metro bundler will reload)
4. Clear any cached state

### Both Onboarding Screens Showing
This shouldn't happen. The flag ensures only one is shown. If it does:
1. Check for typos in the flag name
2. Ensure you're importing from the correct file
3. Clear app cache and rebuild

### Can't See Changes
1. Make sure Metro bundler is running
2. Reload app (shake device → Reload)
3. Or restart with: `npx react-native run-android` / `run-ios`

## Future Enhancements

### A/B Testing
You could make this dynamic:

```javascript
// In featureFlags.js
import AsyncStorage from '@react-native-async-storage/async-storage';

export const getOnboardingFlag = async () => {
  // Could check remote config, user cohort, etc.
  const variant = await AsyncStorage.getItem('onboardingVariant');
  return variant === 'new';
};
```

### Remote Configuration
Integrate with Firebase Remote Config or similar:

```javascript
import remoteConfig from '@react-native-firebase/remote-config';

export const USE_NEW_ONBOARDING = remoteConfig()
  .getValue('use_new_onboarding')
  .asBoolean();
```

### User Preference
Let users choose in settings:

```javascript
// In Settings screen
const toggleOnboarding = async () => {
  await AsyncStorage.setItem('preferredOnboarding', 'new');
  // Use this preference in featureFlags.js
};
```

## Summary

The feature flag system provides:
- ✅ Easy switching between old and new onboarding
- ✅ Single point of control (`featureFlags.js`)
- ✅ Both implementations maintained
- ✅ No breaking changes to existing code
- ✅ Simple testing and validation

**Default**: NEW onboarding is active (`USE_NEW_ONBOARDING = true`)

To switch back to old onboarding, simply change the flag to `false`.
