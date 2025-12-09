import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function SearchLoadingScreen({ searchData, onComplete }) {
    const progressAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Animate progress bar
        Animated.timing(progressAnim, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: false,
        }).start();

        // Simulate search completion
        const timer = setTimeout(() => {
            if (onComplete) {
                onComplete();
            }
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    const progressWidth = progressAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '46%'],
    });

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                {/* Illustration */}
                <View style={styles.illustrationContainer}>
                    <Text style={styles.illustrationEmoji}>🔍</Text>
                    <Text style={styles.worldEmoji}>🌍</Text>
                    <Text style={styles.peopleEmoji}>👥</Text>
                </View>

                {/* Progress Bar */}
                <View style={styles.progressContainer}>
                    <View style={styles.progressBarBackground}>
                        <Animated.View style={[styles.progressBarFill, { width: progressWidth }]} />
                    </View>
                    <View style={styles.percentageBadge}>
                        <Text style={styles.percentageText}>46%</Text>
                    </View>
                </View>

                {/* Searching Text */}
                <Text style={styles.searchingText}>Searching</Text>

                {/* Optional: Display search info */}
                {searchData && (
                    <View style={styles.searchInfo}>
                        <Text style={styles.searchInfoText}>
                            Location: {searchData.location}
                        </Text>
                        <Text style={styles.searchInfoText}>Range: {searchData.range}</Text>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    content: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 48,
        alignItems: 'center',
        width: '100%',
        maxWidth: 400,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    illustrationContainer: {
        position: 'relative',
        width: 200,
        height: 200,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40,
    },
    illustrationEmoji: {
        fontSize: 60,
        position: 'absolute',
        top: 20,
        left: 30,
    },
    worldEmoji: {
        fontSize: 100,
    },
    peopleEmoji: {
        fontSize: 40,
        position: 'absolute',
        bottom: 20,
        right: 30,
    },
    progressContainer: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 24,
    },
    progressBarBackground: {
        width: '100%',
        height: 8,
        backgroundColor: '#E8E8E8',
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 16,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#6B9FA5',
        borderRadius: 4,
    },
    percentageBadge: {
        backgroundColor: '#6B9FA5',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 24,
    },
    percentageText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '600',
    },
    searchingText: {
        fontSize: 20,
        color: '#666666',
        fontWeight: '500',
    },
    searchInfo: {
        marginTop: 24,
        alignItems: 'center',
    },
    searchInfoText: {
        fontSize: 13,
        color: '#999999',
        marginTop: 4,
    },
});
