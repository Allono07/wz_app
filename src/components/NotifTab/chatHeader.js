import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import colours from '../../constants/colours';
import PropTypes from 'prop-types';
import fonts from '../../constants/fonts';
import { PET_PLACEHOLDER } from '../../assets/images';
import FastImage from 'react-native-fast-image';

class ChatHeader extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { title, imageUrl } = this.props;
    let aImg = PET_PLACEHOLDER;
    if (imageUrl) {
      aImg = { uri: imageUrl };
    }
    return (
      <SafeAreaView>
        <View style={style.container}>
          <View style={style.leftView}>
            <Icon
              onPress={() => {
                this.props.navigation.pop();
              }}
              name={'chevron-left'}
              size={18}
              color={colours.teal}
              style={{ padding: 10 }}
            />
            <FastImage source={aImg} style={style.image} />
            <Text style={style.name}>{title}</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
    marginLeft: 10,
    paddingRight: 20,
  },
  leftView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
  },
  name: {
    color: colours.txtGrey,
    fontSize: 16, // check font size
    fontFamily: fonts.PoppinsRegular,
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 20,
  },
});

ChatHeader.propTypes = {
  title: PropTypes.string,
  imageUrl: PropTypes.string,
};

ChatHeader.defaultProps = {
  title: '',
  imageUrl: '',
};

export default ChatHeader;
