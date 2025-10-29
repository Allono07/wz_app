import React from 'react';
import InterestsAnswersComponent from '../../components/InterestsAnswers';

class InterestsAnswers extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <InterestsAnswersComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default InterestsAnswers;
