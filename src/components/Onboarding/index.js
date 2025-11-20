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
            totalSteps = 4,
            title,
            subtitle,
            images,
            layoutType,
            petCards,
            frames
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

                {/* Conditional Rendering: Different layouts based on screen type */}
                {layoutType === 'cardStack' ? (
                    // Screen 2 & 3: Large frame with pet cards
                    <View style={styles.cardStackContainer}>
                        <View style={styles.largeFrame}>
                            {petCards && petCards.map((card, index) => (
                                <View
                                    key={index}
                                    style={[styles.petCard, card.position]}
                                >
                                    <Image
                                        source={card.image}
                                        style={styles.petCardImage}
                                        resizeMode="cover"
                                    />
                                </View>
                            ))}
                        </View>
                    </View>
                ) : layoutType === 'overlappingFrames' ? (
                    // Screen 4: Overlapping frames layout
                    <View style={[styles.imageContainer, { backgroundColor: colours.white }]}>
                        {frames && frames.map((frame, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.overlappingFrame,
                                    frame.position,
                                    frame.scaleX === -1 && { transform: [{ scaleX: -1 }] },
                                    { zIndex: frame.position.zIndex || index }
                                ]}
                            >
                                <Image
                                    source={frame.image}
                                    style={styles.frameImage}
                                    resizeMode="cover"
                                />
                            </View>
                        ))}
                    </View>
                ) : (
                    // Screen 1: Regular image boxes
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
                )}

                {/* Title & Description */}
                <View style={styles.textContainer}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.subtitle}>{subtitle}</Text>
                </View>

                {/* Bottom Row: Dots (left) and Next Button (right) */}
                <View style={styles.bottomRow}>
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
            </View>
        );
    }
}

export default OnboardingComponent;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
        paddingTop: Platform.OS === 'ios' ? 50 : 30,
    },
    skipButton: {
        position: 'absolute',
        right: 16,
        top: Platform.OS === 'ios' ? 50 : 31,
        paddingVertical: 8,
        paddingHorizontal: 12,
        zIndex: 10,
    },
    skipText: {
        fontFamily: fonts.PoppinsRegular,
        fontWeight: '550',
        fontSize: 19.95,
        lineHeight: 21,
        letterSpacing: -0.22,
        color: '#000000',
    },
    imageContainer: {
        width: '100%',
        height: 380,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        marginTop: 60,
    },
    imageBox: {
        borderWidth: 4,
        borderColor: colours.tabTeal || '#76A7A7',
        borderRadius: 24,
        overflow: 'visible',
        position: 'absolute',
        width: 180,
        height: 180,
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 20,
    },
    textContainer: {
        marginTop: 70,
        paddingHorizontal: 24,
        alignItems: 'flex-start',
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: colours.black || '#000',
        textAlign: 'left',
        fontFamily: fonts.PoppinsSemiBold,
    },
    subtitle: {
        marginTop: 12,
        fontSize: 14,
        color: '#555',
        textAlign: 'left',
        lineHeight: 20,
        fontFamily: fonts.PoppinsRegular,
    },
    bottomRow: {
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    dotsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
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
        backgroundColor: colours.tabTeal || '#76A7A7',
        width: 62.46,
        height: 62.46,
        borderRadius: 111.724,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 31.92,
        shadowOffset: { width: 0, height: 5.32 },
        elevation: 8,
    },
    arrow: {
        color: colours.white,
        fontSize: 32,
        fontFamily: fonts.PoppinsSemiBold,
    },
    // Card Stack Layout Styles (Screen 2)
    cardStackContainer: {
        width: '100%',
        height: 400,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 60,
    },
    largeFrame: {
        width: 344,
        height: 465,
        borderWidth: 4,
        borderColor: colours.tabTeal || '#76A7A7',
        borderRadius: 24,
        position: 'relative',
        overflow: 'hidden',
    },
    petCard: {
        backgroundColor: colours.white,
        width: 184.82,
        height: 223.98,
        borderRadius: 8,
        position: 'absolute',
        shadowColor: 'rgba(25, 33, 74, 0.1)',
        shadowOpacity: 1,
        shadowRadius: 22.6,
        shadowOffset: { width: 0, height: 3.23 },
        elevation: 5,
        paddingBottom: 8,
        overflow: 'hidden',
    },
    petCardImage: {
        width: 184.82,
        height: 164.28,
        borderTopLeftRadius: 6.46,
        borderTopRightRadius: 6.46,
        borderBottomLeftRadius: 24.21,
        borderBottomRightRadius: 6.46,
    },
    // Overlapping Frames Layout Styles (Screen 4)
    overlappingFrame: {
        width: 209,
        height: 316,
        borderWidth: 4,
        borderColor: colours.tabTeal || '#76A7A7',
        borderRadius: 16,
        position: 'absolute',
        overflow: 'hidden',
        backgroundColor: colours.white || '#FFF',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 53,
        shadowOffset: { width: -11, height: 13 },
        elevation: 8,
        opacity: 1,
    },
    frameImage: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
        opacity: 1,
    },
});
