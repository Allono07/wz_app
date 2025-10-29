import React from 'react';
import SplashScreenComponent from '../../components/SplashScreen';

class SplashScreen extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <SplashScreenComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default SplashScreen;
