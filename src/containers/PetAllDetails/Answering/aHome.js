import React from 'react';
import AHomeComponent from '../../../components/PetAllDetails/Answering/aHome';

class AHome extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <AHomeComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default AHome;
