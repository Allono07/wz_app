import React from 'react';
import IntroScreenComponent from '../../components/Intro';

class IntroScreen extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <IntroScreenComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default IntroScreen;
