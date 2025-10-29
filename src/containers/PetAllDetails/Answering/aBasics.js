import React from 'react';
import ABasicsComponent from '../../../components/PetAllDetails/Answering/aBasics';

class ABasics extends React.Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <ABasicsComponent
                navigation={this.props.navigation}
                route={this.props.route}
            />
        );
    }
}

export default ABasics;
