import React from 'react';
import ServerErrorComponent from '../../components/ServerError';

class ServerError extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ServerErrorComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default ServerError;
