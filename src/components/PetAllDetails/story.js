import React from 'react';
import { Text, ImageBackground } from 'react-native';
import { BG_INPUT } from '../../assets/images';
import styles from './styles';

class Story extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <ImageBackground
        source={BG_INPUT}
        style={styles.imgBg}
        imageStyle={{ opacity: 0.8 }}
      >
        <Text
          style={styles.storyInput}
          numberOfLines={0}
          underlineColorAndroid="transparent"
        >
          {this.props.petstory?.petstory}
        </Text>
      </ImageBackground>
    );
  }
}

export default Story;
