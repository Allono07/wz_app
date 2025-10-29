import React from 'react';
import ErrorScreenComponent from '../../components/Error';

class ErrorScreen extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ErrorScreenComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default ErrorScreen;
