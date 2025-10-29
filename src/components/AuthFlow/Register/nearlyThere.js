import React from 'react';
import { View, Text, ImageBackground } from 'react-native';
import { BG_DOG_CAT } from '../../../assets/images';
import styles from '../styles';
import RoundedBtn from '../../common/roundedBtn';
import colours from '../../../constants/colours';
import fonts from '../../../constants/fonts';

class NearlyThereComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  onNext = () => {
    this.props.navigation.navigate('Initial');
  };

  renderDesc() {
    return (
      <View style={styles.body}>
        <Text numberOfLines={0} style={styles.title}>
          Please Check Your Inbox
        </Text>
        <Text numberOfLines={0} style={styles.desc(22)}>
          Please check your inbox to activate your account by clicking on the
          link.
        </Text>
      </View>
    );
  }

  render() {
    return (
      <ImageBackground
        source={BG_DOG_CAT}
        style={styles.imgBg(0.8)}
        imageStyle={{ opacity: 0.2 }}
      >
        <View style={styles.topTransparent(0.4)} />
        {this.renderDesc()}
        <RoundedBtn
          title="Got it!"
          bgColor={colours.teal}
          txtColor={colours.white}
          onPress={() => this.onNext()}
        />
        <View style={{ height: 50 }} />
      </ImageBackground>
    );
  }
}

export default NearlyThereComponent;
