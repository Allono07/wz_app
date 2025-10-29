import React from 'react';
import ApplicantsListComponent from '../../components/ManageAdoptions/ApplicantsList';

class ApplicantsList extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ApplicantsListComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default ApplicantsList;
