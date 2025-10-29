import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { PLUS, NO_CATS, NO_DOGS } from '../../assets/images';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';

class EmptyHome extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      animal: props.animal,
    };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    let { animal } = prevState;
    if (animal != nextProps.animal) {
      animal = nextProps.animal;
    }
    return { animal };
  }

  render() {
    const { animal } = this.state;
    return (
      <View style={style.container}>
        <Image
          source={animal === 'Dogs' ? NO_DOGS : NO_CATS}
          style={style.img}
        />
        <Text style={style.txt} numberOfLines={0}>
          There are currently no {animal.toLowerCase()} up for adoption
        </Text>
        <TouchableOpacity
          style={style.btn}
          onPress={() => {
            this.props.navigation.navigate('SavedPets');
          }}
        >
          <View style={style.plusIcon}>
            <Image source={PLUS} style={style.plusImg} />
          </View>
          <Text style={style.txtFind}>Find a family for your pet</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    width: 260,
    height: 260,
    borderRadius: 130,
    marginTop: -100,
  },
  txt: {
    marginVertical: 40,
    fontSize: 18,
    width: '80%',
    textAlign: 'center',
    color: colours.txtGrey,
    fontFamily: fonts.PoppinsRegular,
  },
  txtFind: {
    fontSize: 16,
    // textAlign: 'center',
    color: colours.teal,
  },
  fontSize: 18, // check font size
  width: '80%',
  textAlign: 'center',
  color: colours.txtGrey,
  btn: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  plusIcon: {
    height: 30,
    width: 30,
    borderRadius: 15,
    backgroundColor: colours.teal,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusImg: {
    height: 16,
    width: 16,
    tintColor: colours.white,
  },
});

export default EmptyHome;
