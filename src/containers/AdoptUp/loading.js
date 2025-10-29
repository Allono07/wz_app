import React from 'react';
import AdoptionLoadingComponent from '../../components/AdoptUp/loading';

class AdoptionLoading extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <AdoptionLoadingComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default AdoptionLoading;
