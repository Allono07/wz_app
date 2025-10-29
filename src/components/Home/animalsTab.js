import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { TAB_CAT, TAB_DOG } from '../../assets/images';
import colours from '../../constants/colours';
import fonts from '../../constants/fonts';

const aList = [
  { id: 1, img: TAB_DOG, title: 'Dogs' },
  { id: 2, img: TAB_CAT, title: 'Cats' },
];

class AnimalsTab extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selected: 1,
    };
  }

  renderItem = (item) => {
    const { selected } = this.state;
    return (
      <TouchableOpacity
        style={style.btn(selected === item.id)}
        onPress={() =>
          this.setState({ selected: item.id }, () => {
            this.props.onSelectTab(item);
          })
        }
      >
        <View style={style.imgView}>
          <Image
            source={item.img}
            style={style.img}
            tintColor={selected === item.id ? colours.teal : colours.black}
          />
        </View>
        <Text style={style.txt(selected === item.id)}>{item.title}</Text>
      </TouchableOpacity>
    );
  };

  render() {
    return (
      <View style={style.container}>
        {aList.map((item) => {
          return this.renderItem(item);
        })}
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: {
    marginVertical: 10,
    flexDirection: 'row',
    backgroundColor: colours.white,
    shadowColor: colours.grey,
    shadowOffset: {
      height: 1,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 1,
    elevation: 4, // Android
  },
  btn: (isSelected) => ({
    marginLeft: 30,
    borderBottomColor: colours.teal,
    borderBottomWidth: isSelected ? 2 : 0,
  }),
  imgView: {
    height: 40,
    width: 40,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    height: 40,
    width: 40,
  },
  line: (isSelected) => ({
    backgroundColor: colours.teal,
    height: isSelected ? 3 : 0,
    marginBottom: 6,
  }),
  txt: (isSelected) => ({
    color: isSelected ? colours.teal : colours.txtGrey,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
    textAlign: 'center',
    marginBottom: 10,
  }),
});

export default AnimalsTab;
