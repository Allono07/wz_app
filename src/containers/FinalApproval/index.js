import React from 'react';
import FinalApprovalComponent from '../../components/FinalApproval';

class FinalApproval extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <FinalApprovalComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default FinalApproval;
