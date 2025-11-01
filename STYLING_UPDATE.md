# Onboarding Styling Update

## Changes Made

### Updated Styles to Match Design Specifications

#### 1. Skip Button
- **Position**: Absolute positioning at top-right
- **Location**: `left: 376px, top: 31px` (adjusted to `right: 16px` for React Native)
- **Typography**:
  - Font size: `19.95px`
  - Line height: `24px`
  - Letter spacing: `-0.22px`
  - Font weight: `500`
  - Color: `#000000`

#### 2. Image Boxes (Rectangles)

**Rectangle 1899 (First Image - Cat)**:
- Width: `247px`
- Height: `247px`
- Position: `left: 45px, top: 253px`
- Border: `4px solid #76A7A7`
- Border radius: `24px`

**Rectangle 1900 (Second Image - Dog)**:
- Width: `247px`
- Height: `247px`
- Position: `left: 151px, top: 386px`
- Border: `4px solid #76A7A7`
- Border radius: `24px`

#### 3. Next Button (Circle Button)
- **Size**: `82.46px × 82.46px`
- **Background**: `#76A7A7` (tabTeal color)
- **Border radius**: `111.724px` (fully circular)
- **Position**: Centered horizontally, bottom positioned
- **Shadow**:
  - Shadow offset: `0px 5.32px`
  - Shadow radius: `31.92px`
  - Shadow opacity: `0.12`
  - Shadow color: `rgba(0, 0, 0, 0.12)`

#### 4. Dots Container (Progress Indicator)
- **Display**: Flex row with space-between
- **Padding**: `10.64px 26.6px`
- **Height**: `103.74px`
- **Position**: Absolute, positioned at bottom
- **Alignment**: Centered with space between dots and next button

### Color Updates

Used `colours.tabTeal` (`#76A7A7`) instead of `colours.teal` for:
- Image box borders
- Next button background

### Layout Changes

1. **Container**: Removed horizontal padding and center alignment to allow absolute positioning
2. **Image Container**: Increased height to `500px` to accommodate positioned rectangles
3. **Text Container**: Positioned absolutely at bottom with proper spacing
4. **Dots Container**: Positioned absolutely with flex layout for proper spacing
5. **Next Button**: Positioned absolutely and centered horizontally

### Files Modified

1. **`src/components/Onboarding/index.js`**
   - Updated all StyleSheet styles
   - Changed positioning from relative to absolute where needed
   - Updated dimensions and colors to match specifications

2. **`src/components/Onboarding/onboardingConfig.js`**
   - Updated first screen image positions:
     - First image: `left: 45, top: 253`
     - Second image: `left: 151, top: 386`

## Visual Layout

```
┌─────────────────────────────────┐
│                         [Skip]  │ ← Top-right, absolute
│                                 │
│                                 │
│     ┌──────────┐                │ ← Rectangle 1899
│     │  Image 1 │                │   left: 45, top: 253
│     └──────────┘                │   247×247, border: 4px
│          ┌──────────┐           │ ← Rectangle 1900
│          │  Image 2 │           │   left: 151, top: 386
│          └──────────┘           │   247×247, border: 4px
│                                 │
│                                 │
│     Find Your Forever Friend    │ ← Title
│   Discover adoptable pets...    │ ← Subtitle
│                                 │
│                                 │
│  ○ ● ○              ( → )      │ ← Dots & Next button
│                                 │   Next: 82.46×82.46
└─────────────────────────────────┘
```

## Testing

Run the app to see the updated styling:

```bash
npx react-native run-android
# or
npx react-native run-ios
```

The first onboarding screen will now display with:
- ✅ Properly positioned image rectangles
- ✅ Larger circular next button
- ✅ Updated skip button styling
- ✅ Correct border colors (#76A7A7)
- ✅ Proper spacing and layout

## Notes

- All pixel values from the design specs have been applied
- Colors use existing theme colors where possible (`colours.tabTeal`)
- Absolute positioning allows precise placement matching design
- Shadow properties create the specified depth effect
- Border radius values create the exact corner rounding specified
