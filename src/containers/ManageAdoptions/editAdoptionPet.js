import React from 'react';
import EditAdoptionPetComponent from '../../components/ManageAdoptions/editAdoptionPet';

class EditAdoptionPet extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <EditAdoptionPetComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default EditAdoptionPet;
