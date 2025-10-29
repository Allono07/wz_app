import React from 'react';
import StartAdoptionComponent from '../../components/StartAdoption';

class StartAdoption extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <StartAdoptionComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default StartAdoption;
