import React from 'react';
import AdopterBasicsComponent from '../../components/AdopterPreference/adopterBasics';

class AdopterBasics extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <AdopterBasicsComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default AdopterBasics;
