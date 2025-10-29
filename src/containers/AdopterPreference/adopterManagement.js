import React from 'react';
import AdopterManagementComponent from '../../components/AdopterPreference/adopterManagement';

class AdopterManagement extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <AdopterManagementComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default AdopterManagement;
