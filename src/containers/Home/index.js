import React from 'react';
import HomeComponent from '../../components/Home';

class Home extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <HomeComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default Home;
