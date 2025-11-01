# Onboarding Testing Guide

## Manual Testing

### Test Case 1: First-Time User Experience
**Objective**: Verify onboarding shows for new users

**Steps**:
1. Clear app data or reinstall app
2. Launch app
3. Wait for SplashScreen to load

**Expected Result**:
- ✅ SplashScreen appears briefly
- ✅ OnboardingScreen appears automatically
- ✅ Shows "Find Your Forever Friend" (Step 1)
- ✅ Skip button is visible in top-right
- ✅ 3 dots indicator shows (first dot active)
- ✅ Next button (arrow) is visible

**Status**: [ ] Pass [ ] Fail

---

### Test Case 2: Skip Functionality
**Objective**: Verify skip button works correctly

**Steps**:
1. Launch app as first-time user
2. OnboardingScreen appears
3. Tap "Skip" button

**Expected Result**:
- ✅ Navigates to Initial screen immediately
- ✅ Onboarding flag saved in AsyncStorage
- ✅ Next app launch skips onboarding

**Status**: [ ] Pass [ ] Fail

---

### Test Case 3: Next Button Navigation
**Objective**: Verify step-by-step navigation

**Steps**:
1. Launch app as first-time user
2. OnboardingScreen appears (Step 1)
3. Tap Next button (→)
4. Observe Step 2 appears
5. Tap Next button again
6. Observe Step 3 appears

**Expected Result**:
- ✅ Step 1 → Step 2 transition works
- ✅ Step 2 → Step 3 transition works
- ✅ Dot indicator updates correctly
- ✅ Content changes (title, subtitle, images)

**Status**: [ ] Pass [ ] Fail

---

### Test Case 4: Complete All Steps
**Objective**: Verify completion flow

**Steps**:
1. Launch app as first-time user
2. OnboardingScreen appears
3. Tap Next through all 3 steps
4. On Step 3, tap Next (final)

**Expected Result**:
- ✅ Navigates to Initial screen
- ✅ Onboarding flag saved
- ✅ Next launch skips onboarding

**Status**: [ ] Pass [ ] Fail

---

### Test Case 5: Returning User
**Objective**: Verify onboarding doesn't show again

**Steps**:
1. Complete onboarding once (Case 3 or 4)
2. Close and restart app
3. Wait for SplashScreen

**Expected Result**:
- ✅ SplashScreen appears
- ✅ Skips OnboardingScreen
- ✅ Goes directly to Initial screen

**Status**: [ ] Pass [ ] Fail

---

### Test Case 6: Logged-In User
**Objective**: Verify logged-in users skip onboarding

**Steps**:
1. Login to app with valid credentials
2. Close app completely
3. Reopen app

**Expected Result**:
- ✅ SplashScreen appears
- ✅ Skips OnboardingScreen
- ✅ Goes directly to Home screen

**Status**: [ ] Pass [ ] Fail

---

### Test Case 7: Android Back Button
**Objective**: Verify back button is disabled during onboarding

**Steps** (Android only):
1. Launch app as first-time user
2. OnboardingScreen appears
3. Press Android back button

**Expected Result**:
- ✅ Back button does nothing
- ✅ User cannot exit onboarding
- ✅ Must use Skip or complete steps

**Status**: [ ] Pass [ ] Fail [ ] N/A (iOS)

---

### Test Case 8: Image Display
**Objective**: Verify images render correctly

**Steps**:
1. Launch app as first-time user
2. View each onboarding step
3. Check image quality and positioning

**Expected Result**:
- ✅ All images load successfully
- ✅ Images are positioned correctly
- ✅ No broken image icons
- ✅ Images fit within borders

**Status**: [ ] Pass [ ] Fail

---

### Test Case 9: Text Readability
**Objective**: Verify text is clear and readable

**Steps**:
1. View all onboarding steps
2. Check title and subtitle text
3. Test on different screen sizes

**Expected Result**:
- ✅ Text is readable on all screens
- ✅ Font sizes are appropriate
- ✅ No text overflow or truncation
- ✅ Proper line spacing

**Status**: [ ] Pass [ ] Fail

---

### Test Case 10: Dot Indicator
**Objective**: Verify progress indicator works

**Steps**:
1. View each onboarding step
2. Observe dot indicator

**Expected Result**:
- ✅ 3 dots always visible
- ✅ Active dot is longer and black
- ✅ Inactive dots are round and gray
- ✅ Indicator updates with each step

**Status**: [ ] Pass [ ] Fail

---

## Automated Testing Scripts

### Test: Reset Onboarding
```javascript
// Run in React Native Debugger or terminal
import OnboardingService from './src/utils/onboardingService';

(async () => {
  try {
    await OnboardingService.resetOnboarding();
    console.log('✅ Onboarding reset successfully');
    console.log('📱 Restart app to see onboarding');
  } catch (error) {
    console.error('❌ Failed to reset:', error);
  }
})();
```

### Test: Check Onboarding Status
```javascript
import OnboardingService from './src/utils/onboardingService';

(async () => {
  const hasCompleted = await OnboardingService.hasCompletedOnboarding();
  console.log('Has completed onboarding:', hasCompleted);
  
  if (hasCompleted) {
    console.log('✅ User has seen onboarding');
  } else {
    console.log('❌ User has NOT seen onboarding');
  }
})();
```

### Test: Mark Onboarding Complete
```javascript
import OnboardingService from './src/utils/onboardingService';

(async () => {
  try {
    await OnboardingService.setOnboardingCompleted();
    console.log('✅ Onboarding marked as complete');
    console.log('📱 Restart app - should skip onboarding');
  } catch (error) {
    console.error('❌ Failed to mark complete:', error);
  }
})();
```

### Test: Check AsyncStorage
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

(async () => {
  // Get all keys
  const keys = await AsyncStorage.getAllKeys();
  console.log('AsyncStorage keys:', keys);
  
  // Get onboarding status
  const hasSeenOnboarding = await AsyncStorage.getItem('hasSeenOnboarding');
  console.log('hasSeenOnboarding value:', hasSeenOnboarding);
  
  // Get user ID
  const userId = await AsyncStorage.getItem('userId');
  console.log('userId value:', userId);
})();
```

---

## Device Testing Matrix

### iOS Testing
| Device | Screen Size | iOS Version | Status |
|--------|-------------|-------------|--------|
| iPhone SE | 4.7" | 14+ | [ ] |
| iPhone 12 | 6.1" | 14+ | [ ] |
| iPhone 12 Pro Max | 6.7" | 14+ | [ ] |
| iPad | 10.2" | 14+ | [ ] |

### Android Testing
| Device | Screen Size | Android Version | Status |
|--------|-------------|-----------------|--------|
| Small Phone | 5.0" | 10+ | [ ] |
| Medium Phone | 6.0" | 10+ | [ ] |
| Large Phone | 6.5"+ | 10+ | [ ] |
| Tablet | 10.0"+ | 10+ | [ ] |

---

## Performance Testing

### Test: Load Time
**Objective**: Ensure onboarding loads quickly

**Steps**:
1. Start timer when app launches
2. Stop when OnboardingScreen is visible

**Expected Result**:
- ✅ Appears within 2 seconds of SplashScreen
- ✅ No lag or stuttering
- ✅ Images load smoothly

**Status**: [ ] Pass [ ] Fail

---

### Test: Memory Usage
**Objective**: Verify no memory leaks

**Steps**:
1. Open app with onboarding
2. Navigate through all steps
3. Complete onboarding
4. Check memory usage in profiler

**Expected Result**:
- ✅ Memory usage is reasonable
- ✅ No memory leaks detected
- ✅ Proper cleanup on unmount

**Status**: [ ] Pass [ ] Fail

---

### Test: Animation Smoothness
**Objective**: Verify smooth transitions

**Steps**:
1. Navigate between onboarding steps
2. Observe transition smoothness
3. Test on older devices

**Expected Result**:
- ✅ Transitions are smooth
- ✅ No frame drops
- ✅ 60 FPS maintained

**Status**: [ ] Pass [ ] Fail

---

## Edge Cases

### Edge Case 1: Interrupted Flow
**Scenario**: User exits app mid-onboarding

**Steps**:
1. Start onboarding
2. Navigate to Step 2
3. Kill app (force close)
4. Reopen app

**Expected Result**:
- ✅ Onboarding starts over from Step 1
- ✅ Flag not saved until completion

**Status**: [ ] Pass [ ] Fail

---

### Edge Case 2: Network Issues
**Scenario**: No internet during onboarding

**Steps**:
1. Disable internet
2. Launch app as first-time user
3. Complete onboarding

**Expected Result**:
- ✅ Onboarding works offline
- ✅ Local images load fine
- ✅ Flag saves successfully

**Status**: [ ] Pass [ ] Fail

---

### Edge Case 3: Storage Full
**Scenario**: Device storage is full

**Steps**:
1. Simulate full storage
2. Complete onboarding
3. Try to save flag

**Expected Result**:
- ✅ Handles error gracefully
- ✅ Still navigates to next screen
- ✅ Shows error message if needed

**Status**: [ ] Pass [ ] Fail

---

### Edge Case 4: Rapid Tapping
**Scenario**: User rapidly taps Next button

**Steps**:
1. Start onboarding
2. Tap Next button 10 times quickly

**Expected Result**:
- ✅ Steps advance one at a time
- ✅ No duplicate navigation
- ✅ No crashes or errors

**Status**: [ ] Pass [ ] Fail

---

### Edge Case 5: Portrait/Landscape
**Scenario**: Rotate device during onboarding

**Steps**:
1. Start onboarding in portrait
2. Rotate to landscape
3. Rotate back to portrait

**Expected Result**:
- ✅ Layout adjusts properly
- ✅ No content cutoff
- ✅ State is maintained

**Status**: [ ] Pass [ ] Fail

---

## Regression Testing

After any code changes, verify:

- [ ] First-time users still see onboarding
- [ ] Returning users still skip onboarding
- [ ] Skip button still works
- [ ] Next button still works
- [ ] All 3 steps are visible
- [ ] Images display correctly
- [ ] Text is readable
- [ ] Dot indicator works
- [ ] Navigation flows correctly
- [ ] AsyncStorage saves properly

---

## Bug Report Template

```
Bug: [Brief description]

Steps to Reproduce:
1. 
2. 
3. 

Expected Behavior:
[What should happen]

Actual Behavior:
[What actually happens]

Device Info:
- Device: [iPhone 12, Samsung Galaxy S21, etc.]
- OS: [iOS 15.0, Android 12, etc.]
- App Version: [1.0.0]

Screenshots:
[Attach screenshots if applicable]

Logs:
[Paste any error logs]

Severity: [Low / Medium / High / Critical]
```

---

## Test Data

### Valid Test Scenarios
```javascript
// Reset and test again
OnboardingService.resetOnboarding()

// Mark complete and test
OnboardingService.setOnboardingCompleted()

// Check status
OnboardingService.hasCompletedOnboarding()
```

### AsyncStorage Test Data
```javascript
// Clear all storage
AsyncStorage.clear()

// Set specific values
AsyncStorage.setItem('hasSeenOnboarding', 'true')
AsyncStorage.setItem('userId', '123')

// Remove specific values
AsyncStorage.removeItem('hasSeenOnboarding')
```

---

## Accessibility Testing

### Screen Reader Testing
- [ ] Enable VoiceOver (iOS) or TalkBack (Android)
- [ ] Navigate through onboarding
- [ ] Verify all elements are announced
- [ ] Verify button labels are clear

### Color Contrast Testing
- [ ] Text-to-background ratio ≥ 4.5:1
- [ ] Active dot stands out from inactive
- [ ] Skip button is visible

### Font Size Testing
- [ ] Enable large text in device settings
- [ ] Verify text doesn't overflow
- [ ] Verify layout still works

---

## Sign-Off

**Tester Name**: ___________________

**Date**: ___________________

**Overall Status**: [ ] All Tests Pass [ ] Some Tests Fail

**Notes**:
_____________________________________________
_____________________________________________
_____________________________________________

**Ready for Production**: [ ] Yes [ ] No
