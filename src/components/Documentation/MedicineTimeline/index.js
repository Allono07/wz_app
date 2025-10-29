import React from 'react';
import { View, Text, StyleSheet, StatusBar, ScrollView } from 'react-native';
import TimelineHeader from './header';
import colours from '../../../constants/colours';
import { connect } from 'react-redux';
import NewEntryButton from './newEntry';
import TimelineList from './list';
import fonts from '../../../constants/fonts';
import { getPetDoc } from '../../../actions/docActions';
import EventEmitter from 'react-native-eventemitter';

const ListHeader = ({ navigation, year, showNewEntryBtn, petId }) => {
  return (
    <View style={style.listHeader}>
      <Text style={style.selectTitle}>{year}</Text>
      {showNewEntryBtn && (
        <NewEntryButton navigation={navigation} onlyBtn={true} petId={petId} />
      )}
    </View>
  );
};

class Timeline extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      petId: props.route?.params?.petid,
      petName: props.route?.params?.petName,
      petImg: props.route?.params?.petImg,
      docDetails: null,
      docErr: null,
    };
  }

  componentDidMount() {
    const { petId } = this.state;
    if (petId) {
      this.props.getPetDoc(petId);
      let callback = (v) => {
        this.props.getPetDoc(petId);
      };
      EventEmitter.on('reloadMedDoc', callback);
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { docReducer } = nextProps;
    let { loading, docDetails, docErr } = prevState;
    if (docReducer.loading != loading) {
      loading = docReducer.loading;
    }
    if (docReducer.docDetails != docDetails) {
      docDetails = docReducer.docDetails;
    }
    if (docReducer.docErr != docErr) {
      docErr = docReducer.docErr;
    }
    return {
      loading,
      docDetails,
      docErr,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let { docDetails, docErr } = this.state;
    if (docDetails != prevState.docDetails) {
    } else if (docErr && docErr != prevState.docErr) {
      //show error message
    }
  }

  renderList() {
    const { docDetails, petId } = this.state;
    const { timelineYears } = docDetails;
    return (
      <>
        {timelineYears.map((item, index) => {
          return (
            <>
              <ListHeader
                navigation={this.props.navigation}
                year={item.year}
                showNewEntryBtn={index === 0}
                petId={petId}
              />
              <TimelineList
                petId={petId}
                data={item.events}
                navigation={this.props.navigation}
              />
            </>
          );
        })}
      </>
    );
  }

  renderEmptyView() {
    const { petId } = this.state;
    return (
      <View style={style.emptyView}>
        <NewEntryButton navigation={this.props.navigation} petId={petId} />
      </View>
    );
  }

  render() {
    const { petName, petImg, docDetails } = this.state;
    StatusBar.setBarStyle('light-content');
    return (
      <View style={style.container}>
        <TimelineHeader
          navigation={this.props.navigation}
          name={petName}
          imageSource={petImg}
        />
        <ScrollView
          bounces={false}
          contentContainerStyle={{ paddingBottom: 10, paddingHorizontal: 20 }}
        >
          {docDetails &&
          docDetails.timelineYears &&
          docDetails.timelineYears.length > 0
            ? this.renderList()
            : this.renderEmptyView()}
        </ScrollView>
      </View>
    );
  }

  componentWillUnmount() {
    StatusBar.setBarStyle('dark-content');
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colours.teal,
    paddingVertical: 50,
  },
  listHeader: {
    marginTop: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectTitle: {
    color: colours.white,
    fontSize: fonts.fSizeFormValue,
    fontFamily: fonts.PoppinsSemiBold,
    marginLeft: 10,
  },
  emptyView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getPetDoc: (petId) => dispatch(getPetDoc(petId)),
});

export default connect(mapStateToPros, mapDispatchToPros)(Timeline);
