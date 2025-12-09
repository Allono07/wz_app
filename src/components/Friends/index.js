import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    SafeAreaView,
    Platform,
} from 'react-native';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import Icon from 'react-native-vector-icons/FontAwesome';
import { goToHome } from '../../Navigation';
import FriendsDiscoveryCard from './friendsDiscoveryCard';

class FriendsComponent extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            friends: [], // Empty dummy list for now
            loading: false,
        };
    }

    componentDidMount() {
        this.loadFriends();
    }

    loadFriends = async () => {
        // Placeholder for future backend API call
        // For now, keeping it as an empty list
        this.setState({ loading: false });
    };

    renderEmptyState = () => {
        return <FriendsDiscoveryCard />;
    };

    renderFriendItem = ({ item }) => {
        return (
            <TouchableOpacity style={style.friendCard}>
                <Image source={{ uri: item.avatar }} style={style.friendAvatar} />
                <View style={style.friendInfo}>
                    <Text style={style.friendName}>{item.name}</Text>
                    <Text style={style.friendPreference}>{item.preference}</Text>
                </View>
                <TouchableOpacity style={style.addButton}>
                    <Icon name={'plus'} size={16} color={colours.white} />
                </TouchableOpacity>
            </TouchableOpacity>
        );
    };

    renderHeader = () => {
        return (
            <View style={style.headerContainer}>
                <Icon
                    onPress={() => {
                        goToHome();
                    }}
                    name={'chevron-left'}
                    size={18}
                    style={style.backIcon}
                    color={colours.teal}
                />
                <Text style={style.heading}>Friends</Text>
                <View style={{ minWidth: 40 }} />
            </View>
        );
    };

    render() {
        const { friends, loading } = this.state;

        // If no friends, show the discovery card as full screen (without header)
        if (friends.length === 0) {
            return <FriendsDiscoveryCard />;
        }

        // If friends exist, show header + friends list
        return (
            <SafeAreaView style={style.container} edges={['top']}>
                {this.renderHeader()}
                <View style={style.contentContainer}>
                    <FlatList
                        data={friends}
                        renderItem={this.renderFriendItem}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={style.listContent}
                        bounces={false}
                    />
                </View>
            </SafeAreaView>
        );
    }
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 50,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: colours.lightGrey || '#F0F0F0',
    },
    backIcon: {
        padding: 10,
    },
    heading: {
        color: colours.txtGrey,
        fontSize: 18,
        fontFamily: fonts.PoppinsMedium,
    },
    contentContainer: {
        flex: 1,
        paddingHorizontal: 20,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: colours.black || '#000',
        marginTop: 20,
        fontFamily: fonts.PoppinsSemiBold,
        textAlign: 'center',
    },
    emptyDesc: {
        fontSize: 16,
        color: colours.txtGrey || '#666',
        marginTop: 12,
        textAlign: 'center',
        lineHeight: 24,
        fontFamily: fonts.PoppinsRegular,
    },
    listContent: {
        paddingVertical: 20,
    },
    friendCard: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 12,
        marginBottom: 12,
        backgroundColor: colours.white,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colours.lightGrey || '#F0F0F0',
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
        color: colours.black || '#000',
        fontFamily: fonts.PoppinsMedium,
    },
    friendPreference: {
        fontSize: 13,
        color: colours.txtGrey || '#666',
        marginTop: 4,
        fontFamily: fonts.PoppinsRegular,
    },
    addButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colours.tabTeal,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default FriendsComponent;
