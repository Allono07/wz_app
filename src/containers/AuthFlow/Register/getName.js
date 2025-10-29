import React from 'react';
import GetNameComponent from '../../../components/AuthFlow/Register/getName';

class GetName extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <GetNameComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default GetName;
