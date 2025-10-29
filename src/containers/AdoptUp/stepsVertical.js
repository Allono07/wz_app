import React from 'react';
import StepsVerticalComponent from '../../components/AdoptUp/stepsVertical';

class StepsVertical extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <StepsVerticalComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default StepsVertical;
