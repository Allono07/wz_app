import React from 'react';
import ManageAdoptionsComponent from '../../components/ManageAdoptions';

class ManageAdoptions extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ManageAdoptionsComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default ManageAdoptions;
