import React from 'react';
import NearlyThereComponent from '../../../components/AuthFlow/Register/nearlyThere';

class NearlyThere extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <NearlyThereComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default NearlyThere;
