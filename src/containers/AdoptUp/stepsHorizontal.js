import React from 'react';
import StepsHorizontalComponent from '../../components/AdoptUp/stepsHorizontal';

class StepsHorizontal extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <StepsHorizontalComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default StepsHorizontal;
