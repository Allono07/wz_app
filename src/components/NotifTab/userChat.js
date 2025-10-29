import React from 'react';
import { StyleSheet, SafeAreaView } from 'react-native';
import { GiftedChat, Bubble } from 'react-native-gifted-chat';
import colours from '../../constants/colours';
import ChatHeader from './chatHeader';
import { connect } from 'react-redux';
import { getUserChat, resetUserChat, sendMsg } from '../../actions/chatActions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';

const arr = [
  {
    _id: 1,
    text: 'Hello developer',
    createdAt: new Date(),
    user: {
      _id: 2,
      name: 'React Native',
      avatar: 'https://placeimg.com/140/140/any',
    },
  },
  {
    _id: 2,
    text: 'Hello developerssss',
    createdAt: new Date(),
    user: {
      _id: 1,
      name: 'React Native',
      avatar: 'https://placeimg.com/140/140/any',
    },
  },
];

class UserChatComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: null,
      userChat: [],
      userChatErr: null,
      interestId: props.route?.params.interestId,
      loggedInUserId: null,
    };
  }

  componentDidMount() {
    const { interestId } = this.state;
    this.setUserId();
    this.props.getUserChat(interestId);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { chatReducer } = nextProps;
    let { loading, userChat, userChatErr } = prevState;
    if (chatReducer.loading != loading) {
      loading = chatReducer.loading;
    }
    if (chatReducer.userChat && chatReducer.userChat.chatmessages != userChat) {
      userChat = chatReducer.userChat.chatmessages;
    }
    if (chatReducer.userChatErr != userChatErr) {
      userChatErr = chatReducer.userChatErr;
    }
    return { loading, userChat, userChatErr };
  }

  setUserId = async () => {
    let userId = await AsyncStorage.getItem('userId');
    this.setState({ loggedInUserId: userId });
  };

  onSendMsg = (msg) => {
    const { interestId, loggedInUserId } = this.state;
    let { userChat } = this.state;

    let aObj = {
      petadoptionapplid: `${interestId}`,
      content: msg.text,
    };

    let msgObj = {
      _id: moment().valueOf(),
      text: msg.text,
      createdAt: new Date(),
      user: {
        _id: parseInt(loggedInUserId),
      },
    };
    userChat.push(msgObj);
    this.setState({ userChat });
    this.props.sendMsg(aObj);
  };

  renderChat() {
    const { loggedInUserId, userChat } = this.state;
    if (!loggedInUserId) return null;
    return (
      <GiftedChat
        messages={userChat}
        // messages={arr}
        onSend={(messages) => {
          this.onSendMsg(messages[0]);
        }}
        user={{
          _id: parseInt(loggedInUserId),
        }}
        inverted={false}
        renderAvatar={null}
        renderTime={() => {
          return null;
        }}
        textInputStyle={{ color: colours.txtGrey }}
        renderBubble={(item) => (
          <Bubble
            {...item}
            wrapperStyle={{
              left: { backgroundColor: colours.transparent },
              right: { backgroundColor: colours.txtBgTeal2 },
            }}
            textStyle={{
              left: { color: colours.black },
              right: { color: colours.black },
            }}
          />
        )}
      />
    );
  }

  render() {
    const { params } = this.props.route;
    const { item } = params;
    return (
      <SafeAreaView style={style.container}>
        <ChatHeader
          navigation={this.props.navigation}
          title={item.userName}
          imageUrl={item.userImg}
        />
        {this.renderChat()}
      </SafeAreaView>
    );
  }

  componentWillUnmount() {
    this.props.resetUserChat();
  }
}
const style = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getUserChat: (interestId) => dispatch(getUserChat(interestId)),
  resetUserChat: () => dispatch(resetUserChat()),
  sendMsg: (reqObj) => dispatch(sendMsg(reqObj)),
});

export default connect(mapStateToPros, mapDispatchToPros)(UserChatComponent);
