import React from 'react';
import PreviewComponent from '../../components/AdoptUp/Preview';

class Preview extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <PreviewComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default Preview;
