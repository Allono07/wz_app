import React from 'react';
import ResetPwComponent from '../../../components/AuthFlow/Login/resetPw';

class ResetPw extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ResetPwComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default ResetPw;
