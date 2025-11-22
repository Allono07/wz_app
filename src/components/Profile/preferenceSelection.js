import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    ScrollView,
    Alert,
    Platform,
} from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/FontAwesome';
import { SafeAreaView } from 'react-native-safe-area-context';
import { connect } from 'react-redux';
import { updateUser } from '../../actions/userActions';
import AppLoader from '../common/appLoader';
import { goToHome } from '../../Navigation';

const { width } = Dimensions.get('window');

class PreferenceSelection extends React.Component {
    constructor(props) {
        super(props);
        const { userObj } = this.props.userReducer;
        this.state = {
            selectedOption: userObj?.preference || null,
            loading: false,
            updateUser: null,
            updateUserErr: null,
        };
    }

    static getDerivedStateFromProps(nextProps, prevState) {
        const { userReducer } = nextProps;
        let { loading, updateUser, updateUserErr } = prevState;

        if (userReducer.loading !== loading) {
            loading = userReducer.loading;
        }
        if (userReducer.updateUser !== updateUser) {
            updateUser = userReducer.updateUser;
        }
        if (userReducer.updateUserErr !== updateUserErr) {
            updateUserErr = userReducer.updateUserErr;
        }

        return { loading, updateUser, updateUserErr };
    }

    // componentDidUpdate(prevProps, prevState) {
    //     const { updateUser, updateUserErr } = this.state;

    //     // if (updateUser && updateUser !== prevState.updateUser) {
    //     //     Alert.alert('Success', 'Your preference has been updated');
    //     //     this.props.navigation.goBack();
    //     // } else if (updateUserErr && updateUserErr !== prevState.updateUserErr) {
    //     //     Alert.alert('Error', updateUserErr);
    //     // }
    // }

    handleContinue = async () => {
        const { selectedOption } = this.state;
        const { userObj } = this.props.userReducer;

        if (!selectedOption) {
            Alert.alert('', 'Please select a preference');
            return;
        }

        console.log('=== PREFERENCE UPDATE ===');
        console.log('Selected preference:', selectedOption);
        console.log('Current user:', userObj.userName, userObj.email);
        console.log('========================');

        // Save preference to AsyncStorage (local storage)
        try {
            await AsyncStorage.setItem('userPreference', selectedOption);
            console.log('✓ Preference saved to local storage:', selectedOption);
        } catch (error) {
            console.log('✗ Error saving preference to local storage:', error);
        }

        // Update user with the new preference
        this.props.updateUser(userObj.userName, userObj.email, userObj.profimageurl, selectedOption);
    };

    renderHeader() {
        return (
            <View style={styles.headerContainer}>
                <TouchableOpacity
                    onPress={() => this.props.navigation.goBack()}
                    style={styles.backButton}
                >
                    <Icon
                        name={'chevron-left'}
                        size={20}
                        color={colours.teal}
                    />
                </TouchableOpacity>
                <Text style={styles.headerTitle}></Text>
                <View style={{ minWidth: 40 }} />
            </View>
        );
    }

    render() {
        const { selectedOption, loading } = this.state;

        const options = [
            {
                id: 'Pet Parent',
                title: 'Pet Parent',
                description: "You're a proud parent to one or more furry, feathery, or scaly companions",
                color: colours.tabTeal || '#6B9FA5',
                emoji: '🐕',
            },
            {
                id: 'Pet Lover',
                title: 'Pet Lover',
                description: "You adore animals, even if you don't have one of your own yet",
                color: '#5F6F78',
                emoji: '💙',
            },
        ];

        return (
            <SafeAreaView style={styles.container} edges={['top']}>
                <AppLoader loading={loading} />
                {this.renderHeader()}
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.contentContainer}
                    bounces={false}
                >
                    <View style={styles.header}>
                        <Text style={styles.title}>Are you a pet parent or a pet lover?</Text>
                        <Text style={styles.subtitle}>
                            Let us know so we can make your journey more personal.
                        </Text>
                    </View>

                    <View style={styles.optionsContainer}>
                        {options.map((option) => (
                            <TouchableOpacity
                                key={option.id}
                                style={[
                                    styles.optionCard,
                                    { backgroundColor: option.color },
                                    selectedOption && selectedOption !== option.id && styles.optionCardDisabled,
                                ]}
                                onPress={() => this.setState({ selectedOption: option.id })}
                                activeOpacity={0.8}
                            >
                                <View style={styles.checkboxContainer}>
                                    <View style={styles.checkbox}>
                                        {selectedOption === option.id && (
                                            <View style={styles.checkmark}>
                                                <Text style={styles.checkmarkText}>✓</Text>
                                            </View>
                                        )}
                                    </View>
                                </View>

                                <View style={styles.illustrationContainer}>
                                    <Text style={styles.emoji}>{option.emoji}</Text>
                                </View>

                                <View style={styles.optionContent}>
                                    <Text style={styles.optionTitle}>{option.title}</Text>
                                    <Text style={styles.optionDescription}>{option.description}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {selectedOption && (
                        <TouchableOpacity
                            style={styles.continueButton}
                            onPress={this.handleContinue}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.continueButtonText}>Continue</Text>
                        </TouchableOpacity>
                    )}
                </ScrollView>
            </SafeAreaView>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white || '#FFFFFF',
    },
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        padding: 24,
        paddingBottom: 40,
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 50,
        paddingHorizontal: 10,
    },
    backButton: {
        padding: 10,
    },
    headerTitle: {
        fontSize: 16,
        color: colours.txtGrey || '#666',
        fontFamily: fonts.PoppinsRegular,
    },
    header: {
        marginBottom: 32,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: colours.black || '#000000',
        marginBottom: 12,
        lineHeight: 36,
        fontFamily: fonts.PoppinsSemiBold,
    },
    subtitle: {
        fontSize: 16,
        color: colours.txtGrey || '#666666',
        lineHeight: 24,
        fontFamily: fonts.PoppinsRegular,
    },
    optionsContainer: {
        gap: 20,
    },
    optionCard: {
        borderRadius: 16,
        padding: 24,
        minHeight: 220,
        position: 'relative',
        overflow: 'hidden',
    },
    optionCardDisabled: {
        opacity: 0.4,
    },
    checkboxContainer: {
        position: 'absolute',
        top: 20,
        left: 20,
        zIndex: 10,
    },
    checkbox: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 3,
        borderColor: colours.white || '#FFFFFF',
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkmark: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: colours.white || '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkmarkText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colours.black || '#000000',
    },
    illustrationContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        marginBottom: 16,
    },
    emoji: {
        fontSize: 80,
    },
    optionContent: {
        marginTop: 8,
    },
    optionTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: colours.white || '#000000',
        marginBottom: 8,
        fontFamily: fonts.PoppinsSemiBold,
    },
    optionDescription: {
        fontSize: 15,
        color: colours.white || '#333333',
        lineHeight: 22,
        fontFamily: fonts.PoppinsRegular,
    },
    continueButton: {
        backgroundColor: colours.tabTeal || '#6B9FA5',
        borderRadius: 28,
        paddingVertical: 16,
        paddingHorizontal: 48,
        alignItems: 'center',
        marginTop: 32,
        alignSelf: 'center',
        minWidth: 200,
    },
    continueButtonText: {
        color: colours.white || '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
        fontFamily: fonts.PoppinsSemiBold,
    },
});

export const mapStateToPros = (aReducer) => {
    return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
    updateUser: (name, email, profimageurl, preference) =>
        dispatch(updateUser(name, email, profimageurl, preference)),
});

export default connect(mapStateToPros, mapDispatchToPros)(PreferenceSelection);
