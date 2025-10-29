import React from 'react';
import ConfirmAdoptionComponent from '../../components/InterestsAnswers/confirmAdoption';

class ConfirmAdoption extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ConfirmAdoptionComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default ConfirmAdoption;
