import React from 'react';
import NotifTabComponent from '../../components/NotifTab';

class NotifTab extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <NotifTabComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default NotifTab;
