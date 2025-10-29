import React from 'react';
import AdopterHomeComponent from '../../components/AdopterPreference/adopterHome';

class AdopterHome extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <AdopterHomeComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default AdopterHome;
