import React from 'react';
import GetEmaillComponent from '../../../components/AuthFlow/Register/getEmail';

class GetEmaill extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <GetEmaillComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default GetEmaill;
