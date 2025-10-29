import React from 'react';
import UserChatComponent from '../../components/NotifTab/userChat';

class UserChat extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <UserChatComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default UserChat;
