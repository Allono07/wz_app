import React from 'react';
import ResetOnWayComponent from '../../../components/AuthFlow/Login/resetOnWay';

class ResetOnWay extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ResetOnWayComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default ResetOnWay;
