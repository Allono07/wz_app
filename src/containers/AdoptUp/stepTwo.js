import React from 'react';
import StepTwoComponent from '../../components/AdoptUp/stepTwo';

class StepTwo extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <StepTwoComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default StepTwo;
