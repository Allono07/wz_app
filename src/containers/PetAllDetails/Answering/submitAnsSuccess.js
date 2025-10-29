import React from 'react';
import SubmitAnsSuccessComponent from '../../../components/PetAllDetails/Answering/submitAnsSuccess';

class SubmitAnsSuccess extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <SubmitAnsSuccessComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default SubmitAnsSuccess;
