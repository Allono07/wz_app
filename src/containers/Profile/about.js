import React from 'react';
import AboutComponent from '../../components/Profile/about';

class About extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <AboutComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default About;
