import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    TextInput,
    FlatList,
    Dimensions,
    ScrollView,
    Image,
} from 'react-native';
import SearchLoadingScreen from './searchLoadingScreen';

const { width, height } = Dimensions.get('window');

export default function FriendsDiscoveryCard() {
    const [isEmptyStateModalVisible, setIsEmptyStateModalVisible] = useState(true);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isLoadingVisible, setIsLoadingVisible] = useState(false);
    const [searchData, setSearchData] = useState(null);
    const [foundFriends, setFoundFriends] = useState([]);
    const [location, setLocation] = useState('');
    const [selectedRange, setSelectedRange] = useState('');
    const [showLocationDropdown, setShowLocationDropdown] = useState(false);
    const [showRangeDropdown, setShowRangeDropdown] = useState(false);

    // Sample location suggestions - you can replace with actual API data
    const locationSuggestions = [
        'HVR Colony',
        'HSR Layout',
        'HNPV Complex',
        'Bangalore, Karnataka, India',
        'Mumbai, Maharashtra, India',
    ];

    const rangeOptions = [
        '5 KM',
        '10 KM',
        '15 KM',
        '20 KM',
    ];

    // Dummy friends data
    const dummyFriendsData = [
        {
            id: 1,
            name: 'Sarah Johnson',
            preference: 'Pet Parent',
            avatar: 'https://i.pravatar.cc/150?img=1',
            distance: '2.5 km away',
        },
        {
            id: 2,
            name: 'Mike Chen',
            preference: 'Pet Lover',
            avatar: 'https://i.pravatar.cc/150?img=2',
            distance: '1.8 km away',
        },
        {
            id: 3,
            name: 'Emma Wilson',
            preference: 'Pet Parent',
            avatar: 'https://i.pravatar.cc/150?img=3',
            distance: '3.2 km away',
        },
        {
            id: 4,
            name: 'James Brown',
            preference: 'Pet Lover',
            avatar: 'https://i.pravatar.cc/150?img=4',
            distance: '2.1 km away',
        },
        {
            id: 5,
            name: 'Lisa Anderson',
            preference: 'Pet Parent',
            avatar: 'https://i.pravatar.cc/150?img=5',
            distance: '1.5 km away',
        },
    ];

    const handleDiscover = () => {
        setIsEmptyStateModalVisible(false);
        setIsModalVisible(true);
    };

    const handleSearch = () => {
        setIsModalVisible(false);
        setIsLoadingVisible(true);
        setSearchData({ location, range: selectedRange });
    };

    const handleSearchComplete = () => {
        // After loading completes, show the dummy friends
        setIsLoadingVisible(false);
        setFoundFriends(dummyFriendsData);
    };

    const handleLocationSelect = (selectedLocation) => {
        setLocation(selectedLocation);
        setShowLocationDropdown(false);
    };

    const handleRangeSelect = (range) => {
        setSelectedRange(range);
        setShowRangeDropdown(false);
    };

    const filteredLocations = locationSuggestions.filter((loc) =>
        loc.toLowerCase().includes(location.toLowerCase())
    );

    const renderFriendItem = ({ item }) => (
        <TouchableOpacity style={styles.friendCard}>
            <Image source={{ uri: item.avatar }} style={styles.friendAvatar} />
            <View style={styles.friendInfo}>
                <Text style={styles.friendName}>{item.name}</Text>
                <Text style={styles.friendPreference}>{item.preference}</Text>
                <Text style={styles.friendDistance}>{item.distance}</Text>
            </View>
            <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );

    // If loading, show loading screen
    if (isLoadingVisible) {
        return <SearchLoadingScreen searchData={searchData} onComplete={handleSearchComplete} />;
    }

    // If friends found, show friends list
    if (foundFriends.length > 0) {
        return (
            <View style={styles.friendsListContainer}>
                <View style={styles.friendsHeader}>
                    <Text style={styles.friendsTitle}>Found {foundFriends.length} Friends</Text>
                    <TouchableOpacity onPress={() => setFoundFriends([])}>
                        <Text style={styles.backText}>← New Search</Text>
                    </TouchableOpacity>
                </View>
                <FlatList
                    data={foundFriends}
                    renderItem={renderFriendItem}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.friendsListContent}
                    bounces={false}
                />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Empty State Modal */}
            <Modal
                visible={isEmptyStateModalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setIsEmptyStateModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.emptyCard}>
                        <View style={styles.illustrationContainer}>
                            <Text style={styles.illustrationEmoji}>👫🐕🐱</Text>
                        </View>

                        <Text style={styles.emptyTitle}>You haven't added any friends yet!</Text>
                        <Text style={styles.emptySubtitle}>
                            Want to connect with fellow pet lovers in your area?
                        </Text>

                        <TouchableOpacity
                            style={styles.discoverButton}
                            onPress={handleDiscover}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.discoverButtonText}>Discover</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>



            {/* Personalize Search Modal */}
            <Modal
                visible={isModalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setIsModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <ScrollView showsVerticalScrollIndicator={false}>

                            <Text style={styles.modalTitle}>Let's Personalize Your Search</Text>
                            <Text style={styles.modalSubtitle}>
                                Please fill in a few details to help us find the most relevant pet parents or pet lovers near you.
                            </Text>

                            {/* Location Input */}
                            <Text style={styles.fieldLabel}>Location</Text>
                            <View style={styles.inputWrapper}>
                                <View style={styles.searchIconContainer}>
                                    <Text style={styles.searchIcon}>🔍</Text>
                                </View>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Select"
                                    placeholderTextColor="#999"
                                    value={location}
                                    onChangeText={(text) => {
                                        setLocation(text);
                                        setShowLocationDropdown(text.length > 0);
                                    }}
                                    onFocus={() => setShowLocationDropdown(true)}
                                />
                            </View>

                            {/* Location Dropdown */}
                            {showLocationDropdown && filteredLocations.length > 0 && (
                                <View style={styles.dropdown}>
                                    {filteredLocations.map((loc, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            style={styles.dropdownItem}
                                            onPress={() => handleLocationSelect(loc)}
                                        >
                                            <Text style={styles.dropdownItemText}>{loc}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}

                            {/* Range Selector */}
                            <Text style={styles.fieldLabel}>Range</Text>
                            <TouchableOpacity
                                style={styles.selectInput}
                                onPress={() => setShowRangeDropdown(!showRangeDropdown)}
                                activeOpacity={0.7}
                            >
                                <Text style={[styles.selectText, !selectedRange && styles.placeholderText]}>
                                    {selectedRange || 'Select'}
                                </Text>
                                <Text style={styles.dropdownArrow}>▼</Text>
                            </TouchableOpacity>

                            {/* Range Dropdown */}
                            {showRangeDropdown && (
                                <View style={styles.dropdown}>
                                    {rangeOptions.map((range, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            style={styles.dropdownItem}
                                            onPress={() => handleRangeSelect(range)}
                                        >
                                            <Text style={styles.dropdownItemText}>{range}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}

                            {/* Search Button */}
                            <TouchableOpacity
                                style={[
                                    styles.searchButton,
                                    (!location || !selectedRange) && styles.searchButtonDisabled,
                                ]}
                                onPress={handleSearch}
                                disabled={!location || !selectedRange}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.searchButtonText}>Search</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    emptyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 32,
        alignItems: 'center',
        width: width - 40,
        maxWidth: 450,
    },
    illustrationContainer: {
        backgroundColor: '#D4E5E7',
        borderRadius: 200,
        width: 300,
        height: 200,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
    },
    illustrationEmoji: {
        fontSize: 60,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000000',
        textAlign: 'center',
        marginBottom: 12,
    },
    emptySubtitle: {
        fontSize: 15,
        color: '#666666',
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 22,
    },
    discoverButton: {
        backgroundColor: '#6B9FA5',
        borderRadius: 24,
        paddingVertical: 14,
        paddingHorizontal: 48,
    },
    discoverButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    floatingButton: {
        position: 'absolute',
        bottom: 40,
        right: 40,
        backgroundColor: '#6B9FA5',
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    floatingButtonText: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: '300',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 28,
        width: '100%',
        maxWidth: 400,
        maxHeight: height * 0.8,
    },
    closeButton: {
        alignSelf: 'flex-end',
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F0F0F0',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    closeButtonText: {
        fontSize: 20,
        color: '#666666',
        fontWeight: 'bold',
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 12,
    },
    modalSubtitle: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 28,
        lineHeight: 20,
    },
    fieldLabel: {
        fontSize: 13,
        color: '#666666',
        marginBottom: 8,
        marginTop: 4,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F7',
        borderRadius: 12,
        marginBottom: 8,
    },
    searchIconContainer: {
        paddingLeft: 16,
    },
    searchIcon: {
        fontSize: 20,
    },
    input: {
        flex: 1,
        paddingVertical: 16,
        paddingHorizontal: 12,
        fontSize: 15,
        color: '#000000',
    },
    selectInput: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F5F5F7',
        borderRadius: 12,
        paddingVertical: 16,
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    selectText: {
        fontSize: 15,
        color: '#000000',
    },
    placeholderText: {
        color: '#999',
    },
    dropdownArrow: {
        fontSize: 10,
        color: '#666666',
    },
    dropdown: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        marginBottom: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    dropdownItem: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    dropdownItemText: {
        fontSize: 15,
        color: '#000000',
    },
    searchButton: {
        backgroundColor: '#6B9FA5',
        borderRadius: 24,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 24,
    },
    searchButtonDisabled: {
        backgroundColor: '#CCCCCC',
    },
    searchButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    friendsListContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    friendsHeader: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    friendsTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000000',
    },
    backText: {
        fontSize: 14,
        color: '#6B9FA5',
        fontWeight: '500',
    },
    friendsListContent: {
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    friendCard: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 12,
        marginBottom: 12,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    friendAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 12,
    },
    friendInfo: {
        flex: 1,
    },
    friendName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000000',
    },
    friendPreference: {
        fontSize: 13,
        color: '#6B9FA5',
        marginTop: 4,
        fontWeight: '500',
    },
    friendDistance: {
        fontSize: 12,
        color: '#999999',
        marginTop: 2,
    },
    addButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#6B9FA5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    addButtonText: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: 'bold',
    },
});
