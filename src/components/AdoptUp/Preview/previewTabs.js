import React from 'react';
import { ScrollView, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colours from '../../../constants/colours';
import PropTypes from 'prop-types';
import fonts from '../../../constants/fonts';

const aList = [
  { id: 1, title: 'Profile' },
  { id: 2, title: 'Medicals' },
  { id: 3, title: 'Story' },
  { id: 4, title: 'Questions' },
];

class PreviewTabs extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedId: 1,
    };
  }

  setTab = (selectedId) => {
    this.setState({ selectedId }, () => {
      this.props.onChangeTab(selectedId);
    });
  };

  renderItem = (item) => {
    const { selectedId } = this.state;
    const { disbaleAdoptQs } = this.props;
    if (item.id === 4 && disbaleAdoptQs) return null;
    return (
      <TouchableOpacity
        style={style.btn(selectedId === item.id)}
        onPress={() => this.setTab(item.id)}
        key={item.id}
      >
        <Text style={style.title(selectedId === item.id)} numberOfLines={2}>
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  };

  render() {
    return (
      <ScrollView
        style={style.container}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {aList.map((item) => {
          return this.renderItem(item);
        })}
      </ScrollView>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 0.2,
    marginTop: 20,
    flexDirection: 'row',
  },
  btn: (isSelected) => ({
    marginRight: 10,
    minHeight: 40,
    borderRadius: 20,
    backgroundColor: isSelected ? colours.teal : colours.transparent,
    justifyContent: 'center',
    alignItems: 'center',
  }),
  title: (isSelected) => ({
    fontSize: 14,
    fontFamily: fonts.PoppinsRegular,
    color: isSelected ? colours.white : colours.teal,
    paddingHorizontal: 10,
  }),
});

PreviewTabs.propTypes = {
  disbaleAdoptQs: PropTypes.bool,
};

PreviewTabs.defaultProps = {
  disbaleAdoptQs: false,
};
export default PreviewTabs;
