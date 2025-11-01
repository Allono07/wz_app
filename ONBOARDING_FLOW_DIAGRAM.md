# Onboarding Flow Comparison

## Current Implementation (With Feature Flag)

```
┌─────────────────────────────────────────────────────────────────┐
│                         App Launch                              │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────────┐
│                      SplashScreen                                │
│  (Loads configs, checks login status)                           │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ↓
                    Check userId?
                         │
        ┌────────────────┴────────────────┐
        │                                  │
    YES │                                  │ NO
        ↓                                  ↓
┌──────────────┐              ┌─────────────────────────┐
│     Home     │              │    Initial Screen       │
│  (Logged in) │              │  (Not logged in)        │
└──────────────┘              └────────┬────────────────┘
                                       │
                         User clicks "Get Started"
                                       │
                                       ↓
                         ┌─────────────────────────┐
                         │   Feature Flag Check    │
                         │  USE_NEW_ONBOARDING?    │
                         └────────┬────────────────┘
                                  │
                 ┌────────────────┴────────────────┐
                 │                                  │
            TRUE │                                  │ FALSE
                 ↓                                  ↓
    ┌──────────────────────┐          ┌──────────────────────┐
    │  NEW OnboardingScreen│          │   OLD IntroScreen    │
    │  (Modern UI)         │          │   (Original)         │
    └────────┬─────────────┘          └──────────┬───────────┘
             │                                    │
             │  ┌─────────────────────┐          │
             │  │ 3 Steps with:       │          │
             │  │ • Skip button       │          │
             │  │ • Next button       │          │
             │  │ • Dot indicators    │          │
             │  │ • Custom images     │          │
             │  └─────────────────────┘          │
             │                                    │
             │  User completes or skips           │ User completes slides
             │                                    │
             └────────────────┬───────────────────┘
                              │
                              ↓
                    ┌──────────────────┐
                    │     GetName      │
                    │  (Registration)  │
                    └──────────────────┘
```

## Feature Flag Control

### Location: `src/constants/featureFlags.js`

```javascript
// Set to TRUE for NEW onboarding
export const USE_NEW_ONBOARDING = true;

// Set to FALSE for OLD onboarding  
export const USE_NEW_ONBOARDING = false;
```

### Implementation: `src/components/AuthFlow/initialScreen.js`

```javascript
onPressGetStarted = () => {
  if (USE_NEW_ONBOARDING) {
    // Show NEW modern onboarding
    this.props.navigation.navigate('OnboardingScreen');
  } else {
    // Show OLD original onboarding
    this.props.navigation.navigate('IntroScreen');
  }
};
```

## Side-by-Side Comparison

```
┌─────────────────────────────────┬─────────────────────────────────┐
│      NEW OnboardingScreen       │       OLD IntroScreen           │
├─────────────────────────────────┼─────────────────────────────────┤
│  USE_NEW_ONBOARDING = true      │  USE_NEW_ONBOARDING = false     │
├─────────────────────────────────┼─────────────────────────────────┤
│  ┌─────────────────────────┐    │  ┌─────────────────────────┐    │
│  │  [Skip]                 │    │  │                         │    │
│  │                         │    │  │    Your Furever         │    │
│  │    [🐱]     [🐶]        │    │  │     Community           │    │
│  │                         │    │  │                         │    │
│  │  Find Your Forever      │    │  │  Get ready for an       │    │
│  │      Friend             │    │  │  exciting journey...    │    │
│  │                         │    │  │                         │    │
│  │  Discover adoptable...  │    │  │                         │    │
│  │                         │    │  │                         │    │
│  │    • ● ○                │    │  │    ○ ○ ○                │    │
│  │                         │    │  │                         │    │
│  │        [→]              │    │  │      [Join]             │    │
│  └─────────────────────────┘    │  └─────────────────────────┘    │
│                                 │                                 │
│  Features:                      │  Features:                      │
│  • Skip anytime                 │  • Swipe to navigate            │
│  • Next button                  │  • Done button at end           │
│  • Dot progress indicator       │  • Library-based dots           │
│  • 3 steps                      │  • 3 slides                     │
│  • Modern design                │  • Original design              │
│  • Blocked back button          │  • Normal back button           │
│                                 │                                 │
│  Navigation:                    │  Navigation:                    │
│  OnboardingScreen → GetName     │  IntroScreen → GetName          │
└─────────────────────────────────┴─────────────────────────────────┘
```

## Key Changes From Previous Implementation

### Before (Automatic Onboarding)
```
SplashScreen
    ↓
Check hasSeenOnboarding flag
    ↓
If new user → OnboardingScreen → Initial
If returning → Initial
```

### After (Button-Triggered Onboarding)
```
SplashScreen
    ↓
Check userId only
    ↓
If logged in → Home
If not logged in → Initial
    ↓
User clicks "Get Started"
    ↓
Check USE_NEW_ONBOARDING flag
    ↓
If TRUE → OnboardingScreen → GetName
If FALSE → IntroScreen → GetName
```

## User Journey Examples

### Example 1: New User with NEW Onboarding
```
1. Opens app → SplashScreen
2. Not logged in → Initial Screen
3. Taps "Get Started"
4. Sees NEW OnboardingScreen (3 modern steps)
5. Either completes all steps or taps Skip
6. Goes to GetName to register
```

### Example 2: New User with OLD Onboarding
```
1. Opens app → SplashScreen
2. Not logged in → Initial Screen
3. Taps "Get Started"
4. Sees OLD IntroScreen (3 slides)
5. Swipes through or taps Join
6. Goes to GetName to register
```

### Example 3: Returning User (Already Registered)
```
1. Opens app → SplashScreen
2. Has userId → Goes directly to Home
3. Never sees onboarding again
```

## Toggle Instructions

### Switch to NEW Onboarding
```javascript
// File: src/constants/featureFlags.js
export const USE_NEW_ONBOARDING = true;
```

### Switch to OLD Onboarding
```javascript
// File: src/constants/featureFlags.js
export const USE_NEW_ONBOARDING = false;
```

### Test the Change
1. Edit `featureFlags.js`
2. Save the file
3. Reload app (shake device → Reload)
4. Log out if needed
5. Tap "Get Started" on Initial screen
6. Verify correct onboarding shows

## Files Modified

```
src/
├── constants/
│   └── featureFlags.js (NEW - Feature flag definition)
│
├── components/
│   ├── AuthFlow/
│   │   └── initialScreen.js (MODIFIED - Added flag check)
│   │
│   ├── Onboarding/
│   │   ├── index.js (MODIFIED - Removed storage)
│   │   └── onboardingConfig.js (MODIFIED - Added comments)
│   │
│   └── SplashScreen/
│       └── index.js (MODIFIED - Removed onboarding check)
│
└── containers/
    └── Onboarding/
        └── index.js (MODIFIED - Simplified navigation)
```

## Summary

✅ **Two onboarding flows** available
✅ **Single feature flag** controls which shows
✅ **Both triggered** by "Get Started" button
✅ **Both navigate** to GetName (registration)
✅ **No persistent storage** needed
✅ **Easy to test** and switch between
✅ **Clean implementation** following SOLID principles
