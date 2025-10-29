import React from 'react';
import UpdatePasswordComponent from '../../components/Profile/updatePassword';

class UpdatePassword extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <UpdatePasswordComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default UpdatePassword;
