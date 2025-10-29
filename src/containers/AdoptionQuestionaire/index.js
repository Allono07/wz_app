import React from 'react';
import AdoptionQuestionaireComponent from '../../components/AdoptionQuestionaire';

class AdoptionQuestionaire extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <AdoptionQuestionaireComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default AdoptionQuestionaire;
