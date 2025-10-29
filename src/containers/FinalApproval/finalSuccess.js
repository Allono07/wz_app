import React from 'react';
import FinalSuccessComponent from '../../components/FinalApproval/finalSuccess';

class FinalSuccess extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <FinalSuccessComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default FinalSuccess;
