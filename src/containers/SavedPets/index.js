import React from 'react';
import SavedPetsComponent from '../../components/SavedPets';

class SavedPets extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <SavedPetsComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default SavedPets;
