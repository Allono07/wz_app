/**
 * Feature Flags Configuration
 * Following Single Responsibility Principle - manages feature toggles
 * 
 * To switch between old and new onboarding:
 * - Set USE_NEW_ONBOARDING to true for new onboarding screens
 * - Set USE_NEW_ONBOARDING to false for old IntroScreen
 */

export const USE_NEW_ONBOARDING = true; // Toggle this to switch between old and new onboarding

/**
 * Additional feature flags can be added here
 * Examples:
 * export const ENABLE_DARK_MODE = false;
 * export const ENABLE_ANALYTICS = true;
 * export const SHOW_BETA_FEATURES = false;
 */
