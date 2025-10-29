import React from 'react';
import WebScreenComponent from '../../components/WebScreen';

class WebScreen extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <WebScreenComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default WebScreen;
