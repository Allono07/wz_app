import React from 'react';
import PetAllDetailsComponent from '../../components/PetAllDetails';

class PetAllDetails extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <PetAllDetailsComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default PetAllDetails;
