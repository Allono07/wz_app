import React from 'react';
import EventSelectionComponent from '../../components/Documentation/eventSelection';

class EventSelection extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <EventSelectionComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default EventSelection;
