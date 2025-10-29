import React from 'react';
import {
  View,
  Text,
  TextInput,
  ImageBackground,
  Alert,
  Platform,
} from 'react-native';
import { BG_DOG_CAT } from '../../../assets/images';
import colours from '../../../constants/colours';
import ArrowBtn from '../../common/arrowBtn';
import styles from '../styles';
import AppHeader from '../../common/header';
import AppKeyboardView from '../../common/appKeyboardView';

class GetNameComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
    };
  }

  componentDidMount() {
    if (__DEV__) {
      this.setState({ name: 'Arun A' });
    }
  }

  onNext = () => {
    const { name } = this.state;
    let aName = name.trim();
    if (!aName || aName.length <= 0) {
      Alert.alert('', 'Please enter your name');
    } else {
      this.props.navigation.navigate('GetEmail', { name: aName });
    }
  };

  renderDesc() {
    const { name } = this.state;
    return (
      <View style={styles.body}>
        <Text numberOfLines={0} style={styles.title}>
          Hello, Friend. What's Your Name
        </Text>
        <TextInput
          value={name}
          autoCorrect={false}
          onChangeText={(name) => this.setState({ name })}
          placeholder="Your name"
          placeholderTextColor={colours.grey}
          style={styles.inputStyle(22)}
        />
      </View>
    );
  }

  render() {
    return (
      <ImageBackground
        source={BG_DOG_CAT}
        style={styles.imgBg(0.7)}
        imageStyle={{ opacity: 0.2 }}
      >
        <AppKeyboardView>
          {Platform.OS === 'android' && <View style={{ height: 20 }} />}
          <AppHeader
            navigation={this.props.navigation}
            iconColor={colours.white}
          />
          <View style={styles.topTransparent(0.2)} />
          {this.renderDesc()}
        </AppKeyboardView>
        <ArrowBtn
          bgColor={colours.teal}
          onPress={() => this.onNext()}
          hideShadow
        />
      </ImageBackground>
    );
  }
}

export default GetNameComponent;
