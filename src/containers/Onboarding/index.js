import React from 'react';
import { BackHandler } from 'react-native';
import OnboardingComponent from '../../components/Onboarding';
import OnboardingService from '../../utils/onboardingService';
import {
    ONBOARDING_SCREENS,
    TOTAL_ONBOARDING_STEPS
} from '../../components/Onboarding/onboardingConfig';

/**
 * Onboarding Container
 * Following Container/Presenter pattern and Single Responsibility Principle
 * Handles business logic and state management for onboarding flow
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
     * Mark onboarding as complete and navigate to next screen
     * Following Interface Segregation Principle - clean separation of concerns
     */
    completeOnboarding = async () => {
        try {
            await OnboardingService.setOnboardingCompleted();
            this.navigateToNext();
        } catch (error) {
            console.error('Error saving onboarding status:', error);
            // Still navigate even if storage fails
            this.navigateToNext();
        }
    };

    /**
     * Navigate to the appropriate next screen
     * Following Dependency Inversion Principle - depends on navigation abstraction
     */
    navigateToNext = () => {
        // Navigate to Initial screen after onboarding
        this.props.navigation.replace('Initial');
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
                onSkip={this.handleSkip}
                onNext={this.handleNext}
            />
        );
    }
}

export default OnboardingScreen;
