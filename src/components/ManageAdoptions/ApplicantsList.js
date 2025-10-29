import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import colours from '../../constants/colours';
import Icon from 'react-native-vector-icons/FontAwesome';
import AppHeader from '../common/header';
import { connect } from 'react-redux';
import { getApplicantsList } from '../../actions/manageAdoptions';
import AppLoader from '../common/appLoader';
import fonts from '../../constants/fonts';
import { PET_PLACEHOLDER } from '../../assets/images';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import FastImage from 'react-native-fast-image';

class ApplicantsListComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      applicantsList: [],
      petImgUrl: null,
      applicantsListErr: null,
    };
  }

  componentDidMount() {
    const { params } = this.props.route;
    this.props.getApplicantsList(params.item.petid);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { manageAdoptionsReducer } = nextProps;
    let { loading, applicantsList, petImgUrl, applicantsListErr } = prevState;
    if (manageAdoptionsReducer.loading != loading) {
      loading = manageAdoptionsReducer.loading;
    }
    if (manageAdoptionsReducer.applicantsList != applicantsList) {
      applicantsList = manageAdoptionsReducer.applicantsList;
    }
    if (manageAdoptionsReducer.petImgUrl != petImgUrl) {
      petImgUrl = manageAdoptionsReducer.petImgUrl;
    }
    if (manageAdoptionsReducer.applicantsListErr != applicantsListErr) {
      applicantsListErr = manageAdoptionsReducer.applicantsListErr;
    }
    return { loading, applicantsList, petImgUrl, applicantsListErr };
  }

  goToScreen(item) {
    const { petImgUrl } = this.state;
    let aImg = PET_PLACEHOLDER;
    if (petImgUrl) {
      aImg = { uri: petImgUrl };
    }
    if (item.status.includes('pending')) {
      this.props.navigation.navigate('InterestsAnswers', {
        interestid: item.adoptinterestid,
        userName: item.userName,
        imgUrl: petImgUrl,
        userImgUrl: item.userProfImageUrl,
      });
    }
  }

  renderItem(item, index) {
    let aImg = PET_PLACEHOLDER;
    let statusColor = colours.teal;
    if (item.statusColor) {
      statusColor = item.statusColor;
    }
    if (item.userProfImageUrl) {
      aImg = { uri: item.userProfImageUrl };
    }
    return (
      <TouchableOpacity
        style={style.itemView}
        disabled={!item.status.includes('pending')}
        onPress={() => {
          this.goToScreen(item);
        }}
      >
        <FastImage source={aImg} style={style.img} />
        <View style={{ flex: 0.9 }}>
          <Text style={style.txtName}>{item.userName}</Text>
          <Text style={style.txtId(statusColor)}>{item.status}</Text>
        </View>
        {item.status.includes('pending') && (
          <Icon
            name={'chevron-right'}
            style={style.backIcon}
            size={12}
            color={colours.teal}
          />
        )}
      </TouchableOpacity>
    );
  }

  renderList() {
    const { applicantsList } = this.state;
    return (
      <FlatList
        data={applicantsList}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item, index }) => this.renderItem(item, index)}
        keyExtractor={(item) => item.id}
      />
    );
  }

  render() {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <AppLoader loading={this.state.loading} />
        <AppHeader
          navigation={this.props.navigation}
          title="Manage Adoptions"
        />
        <Text style={style.title}>Applicants</Text>
        {this.renderList()}
      </SafeAreaView>
    );
  }
}

const style = StyleSheet.create({
  itemView: {
    marginHorizontal: 20,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: colours.lineGrey,
    borderBottomWidth: 0,
    paddingBottom: 10,
  },
  title: {
    color: colours.teal,
    fontSize: 22,
    fontFamily: fonts.PoppinsMedium,
    marginLeft: 20,
    marginBottom: 20,
  },
  img: {
    height: 40,
    width: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  editView: {
    backgroundColor: colours.white,
    height: 40,
    width: 40,
    borderRadius: 20,
    overflow: 'hidden',
    alignSelf: 'flex-end',
    marginTop: 10,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countView: {
    backgroundColor: colours.teal,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  txtName: {
    color: colours.txtGrey,
    fontSize: 18,
    fontFamily: fonts.PoppinsSemiBold,
  },
  txtId: (statusColor) => ({
    color: statusColor,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  }),
  txtCount: {
    color: colours.white,
    paddingHorizontal: 20,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getApplicantsList: (petId) => dispatch(getApplicantsList(petId)),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros,
)(ApplicantsListComponent);
