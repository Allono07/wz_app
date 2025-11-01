import { TAB_CAT, TAB_DOG, BG_DOG_CAT, HEART, PAW_GREEN } from '../../assets/images';

/**
 * Onboarding screen configuration
 * Following Single Responsibility Principle - this file only handles onboarding data
 * 
 * FEATURE FLAG CONTROL:
 * To switch between old IntroScreen and new OnboardingScreen:
 * - Edit src/constants/featureFlags.js
 * - Set USE_NEW_ONBOARDING to true for these new screens
 * - Set USE_NEW_ONBOARDING to false for old IntroScreen
 */
export const ONBOARDING_SCREENS = [
    {
        id: 1,
        title: 'Find Your Forever Friend',
        subtitle: 'Discover adoptable pets near you and make a life-changing connection in just a few taps.',
        images: [
            {
                source: TAB_CAT,
                style: {
                    top: 10,
                    left: 50
                }
            },
            {
                source: TAB_DOG,
                style: {
                    top: 140,
                    right: 30
                }
            }
        ]
    },
    {
        id: 2,
        title: 'Endless Love Through Adoptions',
        subtitle: 'Explore a diverse range of adorable pets waiting for their forever homes. Give them a second chance at happiness.',
        images: [
            {
                source: HEART,
                style: { top: 20, left: 40 }
            },
            {
                source: PAW_GREEN,
                style: { top: 100, right: 40 }
            }
        ]
    },
    {
        id: 3,
        title: 'Digital Health Documentation',
        subtitle: 'Ensure your pet\'s well-being with easy health tracking. From vaccinations to regular check-ups, we\'ve got you covered.',
        images: [
            {
                source: BG_DOG_CAT,
                style: { top: 40, alignSelf: 'center' }
            }
        ]
    }
];

export const TOTAL_ONBOARDING_STEPS = ONBOARDING_SCREENS.length;

export const ONBOARDING_STORAGE_KEY = 'hasSeenOnboarding';
