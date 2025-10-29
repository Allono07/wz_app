import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TextInput,
  Dimensions,
} from 'react-native';
import { BG_INPUT } from '../../../../assets/images';
import colours from '../../../../constants/colours';
import { connect } from 'react-redux';
import { setStory } from '../../../../actions/createPetProfile';
import fonts from '../../../../constants/fonts';

const screenHeight = Dimensions.get('screen').height;

class StoryInput extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      story: props.cppReducer.story ? props.cppReducer.story : '',
    };
  }

  componentDidMount() {
    if (__DEV__) {
      if (!this.state.story.length || this.state.story.length <= 0) {
        this.setState({
          story: 'A dummy story',
        });
      }
    }
  }

  setStory = (story) => {
    this.setState({ story }, () => {
      this.props.setStory(story.trim());
    });
  };

  render() {
    return (
      <>
        <Text style={style.title} numberOfLines={0}>
          Stories create a bond with the potential adopters and increases the
          chances of adoptions
        </Text>
        <ImageBackground
          source={BG_INPUT}
          style={style.imgBg}
          imageStyle={{ opacity: 0.4 }}
        >
          <TextInput
            style={style.input}
            value={this.state.story}
            onChangeText={(text) => this.setStory(text)}
            textAlignVertical="top"
            multiline={true}
            underlineColorAndroid="transparent"
          />
        </ImageBackground>
      </>
    );
  }
}

const style = StyleSheet.create({
  imgBg: {
    width: '100%',
    alignItems: 'flex-end',
    opacity: 1,
    // backgroundColor: colours.tabTeal,
    borderRadius: 20,
    overflow: 'hidden',
  },
  title: {
    color: colours.txtGrey,
    fontFamily: fonts.PoppinsRegular,
    fontSize: 14,
    marginTop: 20,
  },
  input: {
    marginTop: 20,
    padding: 20,
    borderBottomColor: colours.transparent,
    backgroundColor: colours.transparent,
    borderBottomWidth: 1,
    height: screenHeight * 0.6,
    width: '100%',
    borderRadius: 20,
    color: colours.teal,
    fontFamily: fonts.PoppinsRegular,
    fontSize: 16,
  },
  rowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  txtLabel: {
    color: colours.teal,
    fontSize: 18,
    fontWeight: '500',
    marginTop: 10,
  },
});

export const mapStateToPros = (state) => {
  return {
    cppReducer: state.cppReducer,
  };
};

export const mapDispatchToPros = (dispatch) => ({
  setStory: (txt) => dispatch(setStory(txt)),
});

export default connect(mapStateToPros, mapDispatchToPros)(StoryInput);
