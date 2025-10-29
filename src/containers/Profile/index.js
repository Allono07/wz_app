import React from 'react';
import ProfileComponent from '../../components/Profile';

class Profile extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ProfileComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default Profile;
