import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import colours from '../../../constants/colours';
import { PET_PLACEHOLDER } from '../../../assets/images';
import fonts from '../../../constants/fonts';
import FastImage from 'react-native-fast-image';
import Icon from 'react-native-vector-icons/FontAwesome';

const BackIcon = ({ navigation }) => {
  return (
    <View style={style.backIconContainer}>
      <Icon
        onPress={() => {
          navigation.navigate('SavedPets');
        }}
        name={'chevron-left'}
        size={18}
        color={colours.white}
        style={{ padding: 10 }}
      />
      <Text style={style.heading}>Medical Details</Text>
      <View style={{ minWidth: 40 }} />
    </View>
  );
};

const TimelineHeader = ({ navigation, name, imageSource }) => {
  let aImg = { uri: imageSource };
  if (!imageSource) {
    aImg = PET_PLACEHOLDER;
  }
  return (
    <SafeAreaView>
      <BackIcon navigation={navigation} />
      <View style={style.container}>
        <FastImage source={aImg} style={style.image} />
        <Text style={style.name}>{name}</Text>
      </View>
    </SafeAreaView>
  );
};

const style = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    marginHorizontal: 20,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginRight: 10,
    backgroundColor: colours.grey,
  },
  name: {
    fontSize: 22,
    fontFamily: fonts.PoppinsRegular,
    marginLeft: 20,
    color: colours.white,
  },
  btn: {
    marginTop: 20,
  },
  backIconContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
    marginLeft: 10,
  },
  heading: {
    color: colours.white,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  },
});

export default TimelineHeader;
