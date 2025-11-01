import AsyncStorage from '@react-native-async-storage/async-storage';
import { ONBOARDING_STORAGE_KEY } from '../components/Onboarding/onboardingConfig';

/**
 * Onboarding Service
 * Following Single Responsibility Principle - handles all onboarding-related storage operations
 * Following Dependency Inversion Principle - abstract storage operations
 */
class OnboardingService {
    /**
     * Check if user has completed onboarding
     * @returns {Promise<boolean>}
     */
    static async hasCompletedOnboarding() {
        try {
            const value = await AsyncStorage.getItem(ONBOARDING_STORAGE_KEY);
            return value === 'true';
        } catch (error) {
            console.error('Error checking onboarding status:', error);
            return false;
        }
    }

    /**
     * Mark onboarding as completed
     * @returns {Promise<void>}
     */
    static async setOnboardingCompleted() {
        try {
            await AsyncStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
        } catch (error) {
            console.error('Error setting onboarding status:', error);
            throw error;
        }
    }

    /**
     * Reset onboarding status (useful for testing or re-showing onboarding)
     * @returns {Promise<void>}
     */
    static async resetOnboarding() {
        try {
            await AsyncStorage.removeItem(ONBOARDING_STORAGE_KEY);
        } catch (error) {
            console.error('Error resetting onboarding status:', error);
            throw error;
        }
    }
}

export default OnboardingService;
