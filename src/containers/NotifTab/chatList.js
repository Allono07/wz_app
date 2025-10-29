import React from 'react';
import ChatListComponent from '../../components/NotifTab/chatList';

class ChatList extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ChatListComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default ChatList;
