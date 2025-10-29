import React from 'react';
import NotificationsComponent from '../../components/NotifTab/notifications';

class Notifications extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <NotificationsComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default Notifications;
