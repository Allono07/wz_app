import React from 'react';
import LoginComponent from '../../../components/AuthFlow/Login';

class Login extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <LoginComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default Login;
