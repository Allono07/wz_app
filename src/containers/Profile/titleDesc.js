import React from 'react';
import TitleDescComponent from '../../components/Profile/titleDesc';

class TitleDesc extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <TitleDescComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default TitleDesc;
