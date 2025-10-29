import React from 'react';
import HomeTabComponent from '../../components/HomeTab';

class HomeTab extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <HomeTabComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default HomeTab;
