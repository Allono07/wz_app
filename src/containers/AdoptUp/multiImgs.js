import React from 'react';
import MultiImgComponent from '../../components/AdoptUp/multiImgs';

class MultiImg extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <MultiImgComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default MultiImg;
