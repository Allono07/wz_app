import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, StatusBar, Platform } from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';

class OnboardingComponent extends React.Component {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        StatusBar.setBarStyle('dark-content');
        if (Platform.OS === 'android') {
            StatusBar.setBackgroundColor('#fff');
        }
    }

    handleSkip = () => {
        if (this.props.onSkip) {
            this.props.onSkip();
        }
    };

    handleNext = () => {
        if (this.props.onNext) {
            this.props.onNext();
        }
    };

    render() {
        const {
            currentStep = 1,
            totalSteps = 3,
            title,
            subtitle,
            images
        } = this.props;

        return (
            <View style={styles.container}>
                {/* Skip Button */}
                <TouchableOpacity
                    onPress={this.handleSkip}
                    style={styles.skipButton}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>

                {/* Pet Images */}
                <View style={styles.imageContainer}>
                    {images && images.map((img, index) => (
                        <View
                            key={index}
                            style={[
                                styles.imageBox,
                                img.style
                            ]}
                        >
                            <Image
                                source={img.source}
                                style={styles.image}
                                resizeMode="cover"
                            />
                        </View>
                    ))}
                </View>

                {/* Title & Description */}
                <View style={styles.textContainer}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.subtitle}>{subtitle}</Text>
                </View>

                {/* Dots Indicator */}
                <View style={styles.dotsContainer}>
                    {Array.from({ length: totalSteps }).map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                index + 1 === currentStep ? styles.dotActive : styles.dotInactive
                            ]}
                        />
                    ))}
                </View>

                {/* Next Button */}
                <TouchableOpacity
                    style={styles.nextButton}
                    onPress={this.handleNext}
                    activeOpacity={0.8}
                >
                    <Text style={styles.arrow}>→</Text>
                </TouchableOpacity>
            </View>
        );
    }
}

export default OnboardingComponent;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
        paddingHorizontal: 24,
        paddingTop: Platform.OS === 'ios' ? 50 : 30,
        alignItems: 'center',
    },
    skipButton: {
        alignSelf: 'flex-end',
        paddingVertical: 8,
        paddingHorizontal: 12,
    },
    skipText: {
        fontSize: 16,
        color: colours.black || '#000',
        fontFamily: fonts.PoppinsRegular,
    },
    imageContainer: {
        width: '100%',
        height: 300,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        marginTop: 20,
    },
    imageBox: {
        borderWidth: 2,
        borderColor: colours.teal || '#9FC5C1',
        borderRadius: 16,
        overflow: 'hidden',
        position: 'absolute',
    },
    image: {
        width: 160,
        height: 160,
        borderRadius: 12,
    },
    textContainer: {
        marginTop: 80,
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: colours.black || '#000',
        textAlign: 'center',
        fontFamily: fonts.PoppinsSemiBold,
    },
    subtitle: {
        marginTop: 12,
        fontSize: 14,
        color: '#555',
        textAlign: 'center',
        lineHeight: 20,
        fontFamily: fonts.PoppinsRegular,
    },
    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 40,
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    dotActive: {
        backgroundColor: colours.black || '#000',
        width: 16,
    },
    dotInactive: {
        backgroundColor: '#ccc',
    },
    nextButton: {
        backgroundColor: colours.teal || '#9FC5C1',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 30,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 4,
    },
    arrow: {
        color: colours.white,
        fontSize: 24,
        fontFamily: fonts.PoppinsSemiBold,
    },
});
