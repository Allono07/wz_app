import React from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';
import {
  TICK_CIRCLE,
  TICK_CIRCLE_CHECKED,
  MANDATORY_CIRCLE,
  MANDATORY_CIRCLE_CHECKED,
} from '../../../assets/images';
import colours from '../../../constants/colours';
import StepTitle from '../subComponents/title';
import styles from '../../AdopterPreference/subComponents/styles';
import { connect } from 'react-redux';

class PreviewPref extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      arrBasicsQ: [],
      arrHomeQ: [],
      arrManageQ: [],
    };
  }

  componentDidMount() {
    if (this.props.cppReducer.isQsSkipped) {
      this.getQsOnSkip();
    } else {
      this.setState({
        arrBasicsQ: this.props.cppReducer.arrBasicsQ,
        arrHomeQ: this.props.cppReducer.arrHomeQ,
        arrManageQ: this.props.cppReducer.arrManageQ,
      });
    }
  }

  getQsOnSkip = () => {
    const { questionaireReducer } = this.props;
    if (
      questionaireReducer.adopterQs &&
      questionaireReducer.adopterQs.length > 0
    ) {
      const { adopterQs } = questionaireReducer;
      let arrBasicsQ = adopterQs.filter(function (item) {
        return item.category === 'Adopter Details';
      });
      let arrHomeQ = adopterQs.filter(function (item) {
        return item.category === 'Adopter Home Details';
      });
      let arrManageQ = adopterQs.filter(function (item) {
        return item.category === 'Pet Management Details';
      });
      this.setState({ arrBasicsQ, arrHomeQ, arrManageQ });
    }
  };

  onNeeded = (item, index, arr) => {
    let aItem = item;
    if (item.selected) {
      aItem.selected = false;
      aItem.mandatory = false;
    } else {
      aItem.selected = true;
    }
    let aArr = this.state[arr];
    aArr.forEach(function (item, i) {
      if (i == index) aArr[i] = aItem;
    });
    this.setState({ [arr]: aArr }, () => {
      const { arrBasicsQ, arrHomeQ, arrManageQ } = this.state;
      this.props.onPrefChanged(arrBasicsQ, arrHomeQ, arrManageQ);
    });
  };

  onMandatory = (item, index, arr) => {
    let aItem = item;
    aItem.mandatory = !item.mandatory;
    let aArr = this.state[arr];
    aArr.forEach(function (item, i) {
      if (i == index) aArr[i] = aItem;
    });
    this.setState({ [arr]: aArr }, () => {
      const { arrBasicsQ, arrHomeQ, arrManageQ } = this.state;
      this.props.onPrefChanged(arrBasicsQ, arrHomeQ, arrManageQ);
    });
  };

  renderItem(item, index, arr) {
    return (
      <View style={styles.rowView}>
        <View>
          <Text style={styles.title}>{item.question}</Text>
          {item.options ? (
            <Text style={styles.txtOptions}>
              Options:{' '}
              {item.options.map((oItem, index) => {
                return (
                  <Text>
                    {oItem}
                    {index !== item.options.length - 1 ? ',' : ''}{' '}
                  </Text>
                );
              })}
            </Text>
          ) : null}
        </View>
        <View style={styles.optionsView}>
          <TouchableOpacity onPress={() => this.onNeeded(item, index, arr)}>
            <Image
              source={item.selected ? TICK_CIRCLE_CHECKED : TICK_CIRCLE}
              style={styles.img}
            />
          </TouchableOpacity>
          {item.selected ? (
            <TouchableOpacity
              onPress={() => this.onMandatory(item, index, arr)}
            >
              <Image
                source={
                  item.mandatory ? MANDATORY_CIRCLE_CHECKED : MANDATORY_CIRCLE
                }
                style={styles.img}
              />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    );
  }

  render() {
    const { arrBasicsQ, arrHomeQ, arrManageQ } = this.state;
    return (
      <>
        <StepTitle step={11} />
        <View style={{ height: 40 }} />
        <FlatList
          data={arrBasicsQ}
          renderItem={({ item, index }) =>
            this.renderItem(item, index, 'arrBasicsQ')
          }
          keyExtractor={(item) => item.id}
        />
        <StepTitle step={12} />
        <View style={{ height: 40 }} />
        <FlatList
          data={arrHomeQ}
          renderItem={({ item, index }) =>
            this.renderItem(item, index, 'arrHomeQ')
          }
          keyExtractor={(item) => item.id}
        />
        <StepTitle step={13} />
        <View style={{ height: 40 }} />
        <FlatList
          data={arrManageQ}
          renderItem={({ item, index }) =>
            this.renderItem(item, index, 'arrManageQ')
          }
          keyExtractor={(item) => item.id}
        />
      </>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
  },
  txtPreview: {
    color: colours.teal,
    fontSize: 18,
    marginVertical: 10,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  // setAdopterBasicsQ: (arrQs) => dispatch(setAdopterBasicsQ(arrQs)),
});

export default connect(mapStateToPros, mapDispatchToPros)(PreviewPref);
