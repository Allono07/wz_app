# 🚀 Onboarding Feature Flag - Quick Reference

## ⚡ Quick Toggle

### File to Edit
```
src/constants/featureFlags.js
```

### Show NEW Onboarding (Default)
```javascript
export const USE_NEW_ONBOARDING = true;
```

### Show OLD Onboarding
```javascript
export const USE_NEW_ONBOARDING = false;
```

---

## 📱 What Happens

### When TRUE (NEW Onboarding)
```
Initial Screen → "Get Started" → NEW OnboardingScreen → GetName
```
- ✅ Modern step-by-step UI
- ✅ Skip button available
- ✅ 3 screens with dot indicators
- ✅ Next button (arrow)

### When FALSE (OLD Onboarding)
```
Initial Screen → "Get Started" → OLD IntroScreen → GetName
```
- ✅ Original slide-based UI
- ✅ Swipe navigation
- ✅ 3 screens with carousel
- ✅ Join button

---

## 🧪 Quick Test

1. **Edit Flag**
   ```bash
   # Open: src/constants/featureFlags.js
   # Change: USE_NEW_ONBOARDING value
   ```

2. **Reload App**
   ```bash
   # Shake device → Reload
   # OR
   # Press 'r' in Metro bundler
   ```

3. **Test Flow**
   - Log out if needed
   - See Initial screen
   - Tap "Get Started"
   - Verify correct onboarding shows

---

## 📂 Key Files

```
src/
├── constants/
│   └── featureFlags.js         ⭐ Edit this to toggle
│
├── components/
│   ├── AuthFlow/
│   │   └── initialScreen.js    ✓ Checks the flag
│   │
│   ├── Onboarding/             (NEW onboarding)
│   │   ├── index.js
│   │   └── onboardingConfig.js
│   │
│   └── Intro/                  (OLD onboarding)
│       └── index.js
│
└── containers/
    ├── Onboarding/             (NEW container)
    │   └── index.js
    │
    └── Intro/                  (OLD container)
        └── index.js
```

---

## 🐛 Troubleshooting

### Flag Not Working?
1. ✅ Correct file? `src/constants/featureFlags.js`
2. ✅ Saved file?
3. ✅ Reloaded app?
4. ✅ Metro running?

### Still Shows Old Onboarding?
```bash
# Reset cache
npx react-native start --reset-cache

# Rebuild
npx react-native run-android
```

### Need to Log Out?
```javascript
// In React Native Debugger console:
import AsyncStorage from '@react-native-async-storage/async-storage';
await AsyncStorage.removeItem('userId');
await AsyncStorage.removeItem('sessionid');
// Then restart app
```

---

## 📊 Comparison

| Feature | NEW | OLD |
|---------|-----|-----|
| **UI** | Modern steps | Carousel slides |
| **Skip** | ✅ Yes | ❌ No |
| **Navigation** | Next button | Swipe/button |
| **Customization** | Easy (config) | Hard (code) |

---

## 📖 Full Documentation

- `FEATURE_FLAG_ONBOARDING.md` - Complete guide
- `ONBOARDING_FLOW_DIAGRAM.md` - Visual diagrams  
- `IMPLEMENTATION_SUMMARY.md` - Full summary

---

## ✅ Status

**Current Setting**: NEW Onboarding (USE_NEW_ONBOARDING = true)

**Ready**: ✅ Production Ready

**To Switch**: Edit one file, reload app. Done! 🎉
