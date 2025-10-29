import React from 'react';
import PointsToEnsureComponent from '../../components/AdoptUp/pointsToEnsure';

class PointsToEnsure extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <PointsToEnsureComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default PointsToEnsure;
