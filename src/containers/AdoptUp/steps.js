import React from 'react';
import AdoptUpStepsComponent from '../../components/AdoptUp/steps';

class AdoptUpSteps extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <AdoptUpStepsComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default AdoptUpSteps;
