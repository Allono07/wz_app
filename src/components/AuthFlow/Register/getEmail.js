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

class GetEmailComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      name: '',
    };
  }

  componentDidMount() {
    if (__DEV__) {
      this.setState({ email: 'annamalai.arun007@gmail.com' });
    }
    const { params } = this.props.route;
    if (params && params.name) {
      this.setState({ name: params.name });
    }
  }

  onNext = () => {
    const { email, name } = this.state;
    let aEmail = email.trim();
    if (!aEmail || aEmail.length <= 0) {
      Alert.alert('', 'Please enter your email');
    } else {
      this.props.navigation.navigate('GetPassword', {
        name: name,
        email: aEmail,
      });
    }
  };

  renderDesc() {
    const { email, name } = this.state;
    return (
      <View style={styles.body}>
        <Text numberOfLines={0} style={styles.title}>
          Hello, {name}.
        </Text>
        <Text numberOfLines={0} style={styles.desc(22)}>
          We are glad to meet you!
        </Text>
        <Text numberOfLines={0} style={styles.lblEmail}>
          Enter Email
        </Text>
        <TextInput
          value={email}
          keyboardType="email-address"
          autoCorrect={false}
          onChangeText={(email) => this.setState({ email })}
          placeholder="Your Email"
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
          <View style={styles.topTransparent(0.4)} />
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

export default GetEmailComponent;
