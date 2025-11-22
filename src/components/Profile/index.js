import React from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Alert,
  BackHandler,
  Platform,
} from 'react-native';
import { connect } from 'react-redux';
import colours from '../../constants/colours';
import { PET_PLACEHOLDER, PENCIL } from '../../assets/images';
import { openPicker } from '@baronha/react-native-multiple-image-picker';
import fonts from '../../constants/fonts';
import RoundedBtn from '../common/roundedBtn';
import {
  updateUser,
  saveUserImg,
  logoutUser,
  deleteUser,
} from '../../actions/userActions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppLoader from '../common/appLoader';
import Icon from 'react-native-vector-icons/FontAwesome';
import { StackActions, CommonActions } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FastImage from 'react-native-fast-image';
import { getConfigValue } from '../../constants/appFns';
import { goToHome } from '../../Navigation';

class ProfileComponent extends React.Component {
  constructor(props) {
    super(props);
    const { userObj } = this.props.userReducer;
    this.state = {
      loading: false,
      img: null,
      name: userObj?.userName,
      email: userObj?.email,
      updateUser: null,
      updateUserErr: null,
      saveImg: null,
      saveImgErr: null,
      userObj: userObj,
      logout: null,
      logoutErr: null,
      deleteAcc: null,
      deleteErr: null,
      localPreference: null,
    };
    this.txtName = null;
    this.txtEmail = null;
  }

  componentDidMount() {
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButton);
    this.loadLocalPreference();
  }

  loadLocalPreference = async () => {
    try {
      const savedPreference = await AsyncStorage.getItem('userPreference');
      if (savedPreference) {
        this.setState({ localPreference: savedPreference });
        console.log('Loaded preference from local storage:', savedPreference);
      }
    } catch (error) {
      console.log('Error loading preference from local storage:', error);
    }
  };

  static getDerivedStateFromProps(nextProps, prevState) {
    const { userReducer } = nextProps;
    let {
      loading,
      updateUser,
      updateUserErr,
      saveImg,
      saveImgErr,
      logout,
      logoutErr,
      deleteAcc,
      deleteErr,
      userObj,
    } = prevState;
    if (userReducer.loading != loading) {
      loading = userReducer.loading;
    }
    if (userReducer.updateUser != updateUser) {
      updateUser = userReducer.updateUser;
    }
    if (userReducer.updateUserErr != updateUserErr) {
      updateUserErr = userReducer.updateUserErr;
    }
    if (userReducer.saveImg != saveImg) {
      saveImg = userReducer.saveImg;
    }
    if (userReducer.saveImgErr != saveImgErr) {
      saveImgErr = userReducer.saveImgErr;
    }
    if (userReducer.logout != logout) {
      logout = userReducer.logout;
    }
    if (userReducer.logoutErr != logoutErr) {
      logoutErr = userReducer.logoutErr;
    }
    if (userReducer.deleteAcc != deleteAcc) {
      deleteAcc = userReducer.deleteAcc;
    }
    if (userReducer.deleteErr != deleteErr) {
      deleteErr = userReducer.deleteErr;
    }
    // Check if userObj preference has changed
    if (userReducer.userObj?.preference !== userObj?.preference) {
      userObj = userReducer.userObj;
    }
    return {
      loading,
      updateUser,
      updateUserErr,
      saveImg,
      saveImgErr,
      logout,
      logoutErr,
      deleteAcc,
      deleteErr,
      userObj,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let {
      updateUser,
      updateUserErr,
      saveImg,
      saveImgErr,
      logout,
      logoutErr,
      deleteAcc,
      deleteErr,
      userObj,
    } = this.state;

    // Check if preference was updated
    if (userObj?.preference && userObj?.preference !== prevState.userObj?.preference) {
      this.props.navigation.navigate('TitleDesc', {
        title: 'Changes Saved',
        desc: 'Your preference has been updated successfully',
      });
      return;
    }

    if (updateUser != prevState.updateUser) {
      this.props.navigation.navigate('TitleDesc', {
        title: 'Changes Saved',
        desc: updateUser,
      });
    } else if (updateUserErr && updateUserErr != prevState.updateUserErr) {
      Alert.alert('', updateUserErr);
    }
    if (saveImg && saveImg != prevState.saveImg) {
      this.saveImgToUpdate(saveImg);
    } else if (saveImgErr && saveImgErr != prevState.saveImgErr) {
      Alert.alert('', saveImgErr);
    }
    if (logout && logout != prevState.logout) {
      this.onLogoutSuccess();
    } else if (logoutErr && logoutErr != prevState.logoutErr) {
      Alert.alert('', logoutErr);
    }
    if (deleteAcc && deleteAcc != prevState.deleteAcc) {
      this.onLogoutSuccess();
    } else if (deleteErr && deleteErr != prevState.deleteErr) {
      Alert.alert('', deleteErr);
    }
  }

  onLogoutSuccess = async () => {
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    AsyncStorage.clear();
    await AsyncStorage.setItem('baseUrl', baseUrl);
    await AsyncStorage.setItem('isLocationPopUpSeen', 'true');
    this.props.navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Initial' }],
      })
    );
  };

  saveImgToUpdate = (imgUrl) => {
    const { name, email } = this.state;
    this.props.updateUser(name, email, imgUrl);
  };

  onPicker = async () => {
    try {
      const response = await openPicker({
        selectedAssets: this.state.img,
        singleSelectedMode: true,
        isExportThumbnail: true,
        usedCameraButton: true,
        selectedColor: colours.teal,
        mediaType: 'image',
        isPreview: false,
      });
      this.setState({ img: response.path });
      this.props.saveUserImg(response.path);
    } catch (e) {
      console.log(e.code, e.message);
    }
  };

  onSave = async () => {
    const { name, email } = this.state;
    this.props.updateUser(name, email);
  };

  onVerify = () => {
    const { name, email } = this.state;
    this.props.updateUser(name, email);
  };

  onUndo = () => {
    const { userObj } = this.state;
    this.setState({ email: userObj.email, name: userObj?.userName });
  };

  onSupport = () => {
    let aUrl = getConfigValue('SUPPORT');
    this.props.navigation.navigate('WebScreen', {
      url: aUrl,
    });
  };

  onAbout = () => {
    this.props.navigation.navigate('AboutScreen');
  };

  onLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        onPress: () => { },
        style: 'cancel',
      },
      {
        text: 'YES',
        onPress: () => {
          this.props.logoutUser();
        },
      },
    ]);
  };

  onDelete = () => {
    Alert.alert(
      'Delete Account?',
      'Are you sure you want to delete your account? Once deleted, you will loose access to this account along with the saved details on Whizkerz',
      [
        {
          text: 'Cancel',
          onPress: () => { },
          style: 'cancel',
        },
        {
          text: 'YES',
          onPress: () => {
            this.props.deleteUser();
          },
        },
      ]
    );
  };

  renderImage() {
    let aImg = PET_PLACEHOLDER;
    const { userObj } = this.state;
    if (userObj.profimageurl) {
      aImg = { uri: userObj.profimageurl };
    }
    return (
      <View style={style.imgView}>
        <TouchableOpacity onPress={() => this.onPicker()}>
          <FastImage source={aImg} style={style.imgBg} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => this.onPicker()} style={style.icon}>
          <Image source={PENCIL} style={style.editImg} />
        </TouchableOpacity>
      </View>
    );
  }

  renderName() {
    const { name, userObj } = this.state;
    let showBtns = false;
    if (name !== userObj.userName) {
      showBtns = true;
    }
    return (
      <View>
        <View style={style.rowView}>
          <Text style={style.label}>User name</Text>
          <TouchableOpacity onPress={() => this.txtName.focus()}>
            <Image source={PENCIL} style={style.editImg} />
          </TouchableOpacity>
        </View>
        <TextInput
          style={style.value}
          value={name}
          autoCorrect={false}
          onChangeText={(txt) => this.setState({ name: txt })}
          ref={(ref) => {
            this.txtName = ref;
          }}
        />
        {showBtns && (
          <View style={style.btnViews}>
            <RoundedBtn
              title="Save"
              bgColor={colours.teal}
              borderColor={colours.teal}
              txtColor={colours.white}
              onPress={() => this.onSave()}
              fontSize={16}
            />
            <View style={{ width: 20 }} />
            <RoundedBtn
              title="Undo"
              bgColor={colours.transparent}
              borderColor={colours.teal}
              txtColor={colours.teal}
              onPress={() => this.onUndo()}
              fontSize={16}
            />
          </View>
        )}
      </View>
    );
  }
  renderPreference() {
    const { userObj, localPreference } = this.state;
    // Use preference from userObj, fall back to local storage, default to 'Not set'
    const preference = userObj?.preference || localPreference || 'Not set';

    return (
      <View>
        <View style={style.rowView}>
          <Text style={style.label}>Preference</Text>
          <TouchableOpacity
            onPress={() => this.props.navigation.navigate('PreferenceSelection')}
          >
            <Image source={PENCIL} style={style.editImg} />
          </TouchableOpacity>
        </View>
        <Text style={style.value}>{preference}</Text>
      </View>
    );
  }

  renderEmail() {
    const { email, userObj } = this.state;
    let showBtns = false;
    if (email !== userObj.email) {
      showBtns = true;
    }
    return (
      <View>
        <View style={style.rowView}>
          <Text style={style.label}>Email</Text>
          {/* <TouchableOpacity onPress={() => this.txtEmail.focus()}>
            <Image source={PENCIL} style={style.editImg} />
          </TouchableOpacity> */}
        </View>
        <TextInput
          editable={false}
          style={style.value}
          value={email}
          autoCorrect={false}
          onChangeText={(txt) => this.setState({ email: txt })}
          ref={(ref) => {
            this.txtEmail = ref;
          }}
        />
        {/* {showBtns && (
          <View style={style.btnViews}>
            <RoundedBtn
              title="Verify"
              bgColor={colours.teal}
              borderColor={colours.teal}
              txtColor={colours.white}
              onPress={() => this.onVerify()}
              fontSize={16}
            />
            <View style={{ width: 20 }} />
            <RoundedBtn
              title="Undo"
              bgColor={colours.transparent}
              borderColor={colours.teal}
              txtColor={colours.teal}
              onPress={() => this.onUndo()}
              fontSize={16}
            />
          </View>
        )} */}
      </View>
    );
  }

  renderPassword() {
    return (
      <View>
        <View style={style.rowView}>
          <Text style={style.label}>Password</Text>
          <TouchableOpacity
            onPress={() => this.props.navigation.navigate('UpdatePassword')}
          >
            <Image source={PENCIL} style={style.editImg} />
          </TouchableOpacity>
        </View>
        <Text style={style.value}>*******</Text>
      </View>
    );
  }

  renderSupport() {
    return (
      <TouchableOpacity onPress={() => this.onSupport()} style={style.rowView}>
        <Text style={style.label}>Support</Text>
        <Icon name={'chevron-right'} color={colours.teal} size={20} />
      </TouchableOpacity>
    );
  }

  renderAbout() {
    return (
      <TouchableOpacity onPress={() => this.onAbout()} style={style.rowView}>
        <Text style={style.label}>About</Text>
        <Icon name={'chevron-right'} color={colours.teal} size={20} />
      </TouchableOpacity>
    );
  }

  renderLogout() {
    return (
      <TouchableOpacity onPress={() => this.onLogout()} style={style.rowView}>
        <Text style={style.label}>Logout</Text>
        <Icon name={'chevron-right'} color={colours.teal} size={20} />
      </TouchableOpacity>
    );
  }

  renderDelete() {
    return (
      <TouchableOpacity onPress={() => this.onDelete()} style={style.rowView}>
        <Text style={style.labelRed}>Delete Account</Text>
        <Icon name={'chevron-right'} color={colours.red} size={20} />
      </TouchableOpacity>
    );
  }

  renderHeader() {
    return (
      <View style={style.hadercontainer}>
        <Icon
          onPress={() => {
            goToHome();
          }}
          name={'chevron-left'}
          size={18}
          style={style.backIcon}
          color={colours.teal}
        />
        <Text style={style.heading}></Text>
        <View style={{ minWidth: 40 }} />
      </View>
    );
  }

  render() {
    const { loading } = this.state;
    return (
      <SafeAreaView style={style.container} edges={['top']}>
        <KeyboardAvoidingView
          style={{ flex: 1, backgroundColor: colours.white }}
          behavior={Platform.OS === 'ios' ? 'padding' : null}
          enabled
          keyboardVerticalOffset={Platform.select({ ios: 20, android: 500 })}
        >
          {Platform.OS === 'android' && <View style={{ height: 20 }} />}
          {this.renderHeader()}
          <Text style={style.txtTitle}>User profile</Text>
          <ScrollView
            style={style.container}
            bounces={false}
            contentContainerStyle={{ paddingBottom: 50 }}
          >
            <AppLoader loading={loading} />
            {/* {this.renderImage()} */}
            <View style={style.fields}>
              {this.renderName()}
              {this.renderPreference()}
              {this.renderEmail()}
              {this.renderPassword()}
              {this.renderSupport()}
              {this.renderAbout()}
              {this.renderLogout()}
              {this.renderDelete()}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButton);
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colours.white,
  },
  backIcon: {
    marginTop: 10,
    marginLeft: 10,
    padding: 10,
  },
  imgView: {
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  imgBg: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignSelf: 'center',
  },
  icon: {
    marginLeft: -40,
    marginTop: 20,
    backgroundColor: colours.white,
    height: 30,
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  editImg: {
    height: 20,
    width: 20,
    tintColor: colours.teal,
  },
  fields: {
    // marginTop: 40,
    marginHorizontal: 20,
  },
  rowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    marginTop: 40,
  },
  btnViews: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 6,
    marginTop: 40,
  },
  label: {
    color: colours.txtGrey,
    fontSize: 18,
    fontFamily: fonts.PoppinsMedium,
  },
  labelRed: {
    color: colours.red,
    fontSize: 18,
    fontFamily: fonts.PoppinsMedium,
    marginBottom: 100,
  },
  value: {
    fontSize: 18,
    fontFamily: fonts.PoppinsRegular,
    color: colours.teal,
  },

  hadercontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
  },
  heading: {
    color: colours.txtGrey,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  },
  txtTitle: {
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 20,
    color: colours.txtGrey,
    fontFamily: fonts.PoppinsSemiBold,
    fontSize: 22,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  updateUser: (name, email, profimageurl) =>
    dispatch(updateUser(name, email, profimageurl)),
  saveUserImg: (file) => dispatch(saveUserImg(file)),
  logoutUser: () => dispatch(logoutUser()),
  deleteUser: () => dispatch(deleteUser()),
});

export default connect(mapStateToPros, mapDispatchToPros)(ProfileComponent);
