import React from 'react';
import InitialComponent from '../../components/AuthFlow/initialScreen';

class Initial extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <InitialComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default Initial;
