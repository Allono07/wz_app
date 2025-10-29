import React from 'react';
import SelectQsPlaceholderComponent from '../../components/AdoptionQuestionaire/selectQsPlaceholder';

class SelectQsPlaceholder extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <SelectQsPlaceholderComponent
        navigation={this.props.navigation}
        route={this.props.route}
      />
    );
  }
}

export default SelectQsPlaceholder;
