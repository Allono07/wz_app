import React from 'react';
import ToBeActivatedComponent from '../../../components/AuthFlow/Login/toBeActivated';

class ToBeActivated extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ToBeActivatedComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default ToBeActivated;
