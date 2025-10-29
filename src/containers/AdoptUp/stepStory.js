import React from 'react';
import StepStoryComponent from '../../components/AdoptUp/stepStory';

class StepStory extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <StepStoryComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default StepStory;
