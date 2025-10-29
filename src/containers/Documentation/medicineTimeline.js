import React from 'react';
import MedicineTimelineComponent from '../../components/Documentation/MedicineTimeline';

class MedicineTimeline extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <MedicineTimelineComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default MedicineTimeline;
