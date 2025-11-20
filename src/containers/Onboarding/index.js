import React from 'react';
import { BackHandler } from 'react-native';
import OnboardingComponent from '../../components/Onboarding';
import {
    ONBOARDING_SCREENS,
    TOTAL_ONBOARDING_STEPS
} from '../../components/Onboarding/onboardingConfig';

/**
 * Onboarding Container
 * Following Container/Presenter pattern and Single Responsibility Principle
 * Handles business logic and state management for onboarding flow
 * 
 * FEATURE FLAG:
 * This screen is shown when USE_NEW_ONBOARDING is true in src/constants/featureFlags.js
 * When false, the old IntroScreen is shown instead
 */
class OnboardingScreen extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            currentStep: 1,
        };
    }

    componentDidMount() {
        // Prevent back button on Android during onboarding
        this.backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            this.handleBackPress
        );
    }

    componentWillUnmount() {
        if (this.backHandler) {
            this.backHandler.remove();
        }
    }

    /**
     * Handle Android back button
     * Following Open/Closed Principle - behavior can be extended without modifying
     */
    handleBackPress = () => {
        // Prevent going back during onboarding
        return true;
    };

    /**
     * Navigate to the appropriate next screen
     * No need to save completion status since this is part of the registration flow
     */
    completeOnboarding = () => {
        this.navigateToNext();
    };

    /**
     * Navigate to the appropriate next screen
     * Following Dependency Inversion Principle - depends on navigation abstraction
     */
    navigateToNext = () => {
        // Navigate to GetName (registration flow) after onboarding
        // This mirrors the old IntroScreen behavior
        this.props.navigation.navigate('GetName');
    };

    /**
     * Handle skip action
     * Following Single Responsibility Principle
     */
    handleSkip = () => {
        this.completeOnboarding();
    };

    /**
     * Handle next/done action
     * Following Single Responsibility Principle
     */
    handleNext = () => {
        const { currentStep } = this.state;

        if (currentStep < TOTAL_ONBOARDING_STEPS) {
            // Move to next step
            this.setState({ currentStep: currentStep + 1 });
        } else {
            // Completed all steps
            this.completeOnboarding();
        }
    };

    render() {
        const { currentStep } = this.state;
        const currentScreenData = ONBOARDING_SCREENS[currentStep - 1];

        return (
            <OnboardingComponent
                currentStep={currentStep}
                totalSteps={TOTAL_ONBOARDING_STEPS}
                title={currentScreenData.title}
                subtitle={currentScreenData.subtitle}
                images={currentScreenData.images}
                layoutType={currentScreenData.layoutType}
                petCards={currentScreenData.petCards}
                frames={currentScreenData.frames}
                onSkip={this.handleSkip}
                onNext={this.handleNext}
            />
        );
    }
}

export default OnboardingScreen;
