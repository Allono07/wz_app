import React from 'react';
import StepOneComponent from '../../components/AdoptUp/stepOne';

class StepOne extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <StepOneComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default StepOne;
