import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import colours from '../../constants/colours';
import PropTypes from 'prop-types';
import fonts from '../../constants/fonts';

class AppHeader extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { title, titleColor, iconColor } = this.props;
    return (
      <SafeAreaView>
        <View style={style.container}>
          <Icon
            onPress={() => {
              this.props.navigation.pop();
            }}
            name={'chevron-left'}
            size={18}
            color={iconColor}
            style={{ padding: 10 }}
          />
          <Text style={style.heading(titleColor)}>{title}</Text>
          <View style={{ minWidth: 40 }} />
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
  },
  heading: (titleColor) => ({
    color: titleColor,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  }),
});

AppHeader.propTypes = {
  title: PropTypes.string,
  titleColor: PropTypes.string,
  iconColor: PropTypes.string,
};

AppHeader.defaultProps = {
  title: '',
  titleColor: colours.txtGrey,
  iconColor: colours.teal,
};

export default AppHeader;
