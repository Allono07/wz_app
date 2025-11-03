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
        subtitle: 'Explore a diverse range of adorable pets waiting for their forever homes.',
        layoutType: 'cardStack', // Special layout for screen 2
        petCards: [
            {
                image: HEART,
                applicants: '16 Applicants',
                name: 'Samantha',
                breed: 'Mixed',
                age: '2 Years 3 Months',
                position: { top: 10, right: 10 },
            },
            {
                image: PAW_GREEN,
                applicants: '25 Applicants',
                name: 'Syria',
                breed: 'Mixed',
                age: '1 Year 3 Months',
                position: { top: 80, left: 0 },
            },
            {
                image: HEART,
                applicants: '10 Applicants',
                name: 'Lucy',
                breed: 'Persian',
                age: '2 Years',
                position: { top: 180, right: 0 },
            },
            {
                image: PAW_GREEN,
                applicants: '40 Applicants',
                name: 'Jerry',
                breed: 'Mixed',
                age: '2 Years 2 Months',
                position: { top: 260, left: 10 },
            },
        ]
    },
    {
        id: 3,
        title: 'Digital Health Documentation',
        subtitle: 'Ensure your pet\'s well-being with easy health tracking. From vaccinations to regular check-ups, we\'ve got you covered.',
        layoutType: 'cardStack', // Special layout for screen 3
        petCards: [
            {
                image: BG_DOG_CAT, // Replace with actual health/document images when available
                applicants: '8 Applicants',
                name: 'Max',
                breed: 'Golden Retriever',
                age: '3 Years',
                position: { top: 10, right: 10 },
            },
            {
                image: HEART, // Replace with actual health/document images when available
                applicants: '12 Applicants',
                name: 'Bella',
                breed: 'Labrador',
                age: '1 Year 6 Months',
                position: { top: 80, left: 0 },
            },
            {
                image: PAW_GREEN, // Replace with actual health/document images when available
                applicants: '20 Applicants',
                name: 'Charlie',
                breed: 'Beagle',
                age: '2 Years',
                position: { top: 180, right: 0 },
            },
            {
                image: TAB_CAT, // Replace with actual health/document images when available
                applicants: '15 Applicants',
                name: 'Luna',
                breed: 'Siamese',
                age: '4 Years',
                position: { top: 260, left: 10 },
            },
        ]
    }
];

export const TOTAL_ONBOARDING_STEPS = ONBOARDING_SCREENS.length;

export const ONBOARDING_STORAGE_KEY = 'hasSeenOnboarding';
