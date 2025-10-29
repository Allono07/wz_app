import React from 'react';
import MedicalDocsComponent from '../../components/Documentation/MedicalDocs';

class MedicalDocs extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <MedicalDocsComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default MedicalDocs;
