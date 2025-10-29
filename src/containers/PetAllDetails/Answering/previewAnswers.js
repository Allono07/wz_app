import React from 'react';
import APreviewComponent from '../../../components/PetAllDetails/Answering/previewAnswers';

class APreview extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <APreviewComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default APreview;
