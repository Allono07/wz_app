import React from 'react';
import GetPasswordComponent from '../../../components/AuthFlow/Register/getPassword';

class GetPassword extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <GetPasswordComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default GetPassword;
