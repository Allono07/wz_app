import React from 'react';
import AManageComponent from '../../../components/PetAllDetails/Answering/aManage';

class AManage extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <AManageComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default AManage;
