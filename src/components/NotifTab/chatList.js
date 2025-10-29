import React from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import { HEART, NO_CHATS, PET_PLACEHOLDER } from '../../assets/images';
import styles from './styles';
import { connect } from 'react-redux';
import { getChatList, blockChat } from '../../actions/chatActions';
import AppLoader from '../common/appLoader';
import EmptyList from './emptyList';
import { SwipeListView } from 'react-native-swipe-list-view';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';
import FastImage from 'react-native-fast-image';

const arr = [
  {
    id: 1,
    userName: 'Arun',
    petname: 'Bailey',
    text: 'Okay, thanks.',
    user: {
      username: 'Teja',
      profImageUrl:
        'https://png.pngtree.com/png-vector/20220217/ourlarge/pngtree-man-using-smart-phone-while-walking-his-dog-png-image_4406669.png',
    },
  },
  {
    id: 2,
    userName: 'Anushka',
    petname: 'Phoebe',
    text: 'No, thanks.',
    user: {
      username: 'Teja',
      profImageUrl:
        'https://png.pngtree.com/png-vector/20220217/ourlarge/pngtree-man-using-smart-phone-while-walking-his-dog-png-image_4406669.png',
    },
  },
  {
    id: 3,
    userName: 'Gokul',
    petname: 'Joey',
    text: 'Okay, thanks.',
    user: {
      username: 'Teja',
      profImageUrl:
        'https://png.pngtree.com/png-vector/20220217/ourlarge/pngtree-man-using-smart-phone-while-walking-his-dog-png-image_4406669.png',
    },
  },
  {
    id: 3,
    userName: 'Teja',
    petname: 'Jo 1',
    text: 'Okay, thanks.',
    user: {
      username: 'Teja',
      profImageUrl:
        'https://png.pngtree.com/png-vector/20220217/ourlarge/pngtree-man-using-smart-phone-while-walking-his-dog-png-image_4406669.png',
    },
  },
];

class ChatListComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: null,
      chatList: [],
      chatListErr: null,
      blockChat: null,
      blockChatErr: null,
    };
  }

  componentDidMount() {
    this.callApi();
    // setTimeout(() => {
    //   this.props.navigation.navigate('UserChat', { item: arr[0] });
    // }, 2000);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { chatReducer } = nextProps;
    let { loading, chatList, chatListErr, blockChat, blockChatErr } = prevState;
    if (chatReducer.loading != loading) {
      loading = chatReducer.loading;
    }
    if (chatReducer.chatList != chatList) {
      chatList = chatReducer.chatList;
    }
    if (chatReducer.chatListErr != chatListErr) {
      chatListErr = chatReducer.chatListErr;
    }
    if (chatReducer.blockChat != blockChat) {
      blockChat = chatReducer.blockChat;
    }
    if (chatReducer.blockChatErr != blockChatErr) {
      blockChatErr = chatReducer.blockChatErr;
    }
    return { loading, chatList, chatListErr, blockChat, blockChatErr };
  }

  componentDidUpdate(prevProps, prevState) {
    let { chatList, chatListErr, blockChat, blockChatErr } = this.state;
    if (chatList != prevState.chatList) {
    } else if (chatListErr && chatListErr != prevState.chatListErr) {
      Alert.alert('', chatListErr);
    } else if (blockChat && blockChat != prevState.blockChat) {
      Alert.alert('', blockChat);
      this.callApi();
    } else if (blockChatErr && blockChatErr != prevState.blockChatErr) {
      Alert.alert('', blockChatErr);
    }
  }

  callApi = async () => {
    this.props.getChatList();
  };

  onBlock = (petadoptapplid, isUnblock) => {
    this.props.blockChat(petadoptapplid, isUnblock);
  };

  onPressItem = (item) => {
    if (
      item.isChatBlocked ||
      item.isAdopted ||
      item.petname.includes('(deleted)') ||
      item.user.username.includes('(deleted)')
    ) {
      console.log('Arun :: chat blocked');
    } else {
      let aObj = {
        userName: item.user.username,
        userImg: item.user.profImageUrl,
      };
      this.props.navigation.navigate('UserChat', {
        item: aObj,
        interestId: item.petadoptapplid,
      });
    }
  };

  renderItem(item, index) {
    let aImg = PET_PLACEHOLDER;
    if (item.user.profImageUrl) {
      aImg = { uri: item.user.profImageUrl };
    }
    return (
      <TouchableWithoutFeedback onPress={() => this.onPressItem(item)}>
        <View style={styles.chatView}>
          <FastImage source={aImg} style={styles.image} />
          <View style={styles.textContainer}>
            <View style={styles.rowView}>
              <Text style={styles.userName}>{item.petname}</Text>
              <Text style={styles.userName}>{`    `}</Text>
              <Image source={HEART} style={styles.heartIcon} />
              <Text style={styles.userName}>{` `}</Text>
              <Text style={styles.petName}>{item.user.username}</Text>
            </View>
            <Text style={styles.message}>{item.text}</Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }

  renderList() {
    const { chatList } = this.state;
    return (
      <SwipeListView
        disableRightSwipe
        disableLeftSwipe={false}
        data={chatList}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => this.renderItem(item, index)}
        keyExtractor={(item) => item.id}
        renderHiddenItem={(data, rowMap) => {
          return (
            <TouchableOpacity
              style={style.viewDelete}
              onPress={() =>
                this.onBlock(data.item.petadoptapplid, data.item.isChatBlocked)
              }
            >
              <Text style={style.txtDelete}>
                {data.item.isChatBlocked ? 'Unblock' : 'Block'}
              </Text>
            </TouchableOpacity>
          );
        }}
        leftOpenValue={0}
        rightOpenValue={-75}
      />
    );
  }

  renderEmptyList() {
    const { loading } = this.state;
    if (loading) return null;
    return (
      <EmptyList img={NO_CHATS} txt="You currently have no active chats" />
    );
  }

  render() {
    const { chatList, loading } = this.state;
    return (
      <SafeAreaView style={styles.container}>
        <AppLoader loading={loading} />
        {chatList && chatList.length > 0
          ? this.renderList()
          : this.renderEmptyList()}
      </SafeAreaView>
    );
  }
}

const style = StyleSheet.create({
  viewDelete: {
    alignSelf: 'flex-end',
    flex: 0.8,
    width: 80,
    backgroundColor: colours.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txtDelete: {
    color: colours.white,
    fontSize: 16,
    fontFamily: fonts.PoppinsRegular,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getChatList: () => dispatch(getChatList()),
  blockChat: (petadoptionapplId, isUnblock) =>
    dispatch(blockChat(petadoptionapplId, isUnblock)),
});

export default connect(mapStateToPros, mapDispatchToPros)(ChatListComponent);
