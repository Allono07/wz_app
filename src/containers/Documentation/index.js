import React from 'react';
import DocumentationComponent from '../../components/Documentation';
import { connect } from 'react-redux';
import { StackActions } from '@react-navigation/native';

class Documentation extends React.Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    this.checkIfPetsAlreadyPresent();
  }

  checkIfPetsAlreadyPresent() {
    const { savedPets } = this.props.savedPetsReducer;
    if (savedPets && savedPets.length > 0) {
      this.props.navigation.dispatch(
        StackActions.replace('SavedPets', {
          isDocFlow: true,
        })
      );
    }
  }

  render() {
    return (
      <DocumentationComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({});

export default connect(mapStateToPros, mapDispatchToPros)(Documentation);
