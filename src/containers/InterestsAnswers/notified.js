import React from 'react';
import NotifiedComponent from '../../components/InterestsAnswers/notified';

class NotifiedScreen extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <NotifiedComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default NotifiedScreen;
