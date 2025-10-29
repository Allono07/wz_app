import React from 'react';
import {
  View,
  Text,
  Image,
  Alert,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import colours from '../../constants/colours';
import { connect } from 'react-redux';
import {
  getAdoptionList,
  removeFromAdoption,
} from '../../actions/manageAdoptions';
import fonts from '../../constants/fonts';
import AppLoader from '../common/appLoader';
import { CLOSE, PENCIL, PET_PLACEHOLDER } from '../../assets/images';
import EmptyManageList from './emptyList';
import FastImage from 'react-native-fast-image';
import EventEmitter from 'react-native-eventemitter';

class AdoptionList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      adoptionList: [],
      adoptionListErr: null,
      removeItem: null,
      removeItemErr: null,
    };
  }

  componentDidMount() {
    this.callApi();
    EventEmitter.on('getAdoptionListEvent', () => {
      this.callApi();
    });
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { manageAdoptionsReducer } = nextProps;
    let { loading, adoptionList, adoptionListErr, removeItem, removeItemErr } =
      prevState;
    if (manageAdoptionsReducer.loading != loading) {
      loading = manageAdoptionsReducer.loading;
    }
    if (manageAdoptionsReducer.adoptionList != adoptionList) {
      adoptionList = manageAdoptionsReducer.adoptionList;
    }
    if (manageAdoptionsReducer.adoptionListErr != adoptionListErr) {
      adoptionListErr = manageAdoptionsReducer.adoptionListErr;
    }
    if (manageAdoptionsReducer.removeItem != removeItem) {
      removeItem = manageAdoptionsReducer.removeItem;
    }
    if (manageAdoptionsReducer.removeItemErr != removeItemErr) {
      removeItemErr = manageAdoptionsReducer.removeItemErr;
    }
    return {
      loading,
      adoptionList,
      adoptionListErr,
      removeItem,
      removeItemErr,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let { removeItem, removeItemErr } = this.state;
    if (removeItem && removeItem != prevState.removeItem) {
      this.callApi();
    }
  }

  callApi = () => {
    this.props.getAdoptionList();
  };

  onPressDelete = (item) => {
    Alert.alert(
      '',
      `Are you sure you no longer want to find a family for ${item.petname}?`,
      [
        {
          text: 'Cancel',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'YES',
          onPress: () => {
            this.props.removeFromAdoption(item.petid);
          },
        },
      ]
    );
  };

  onPressEdit = (item) => {
    this.props.navigation.navigate('EditAdoptionPet', { item });
  };

  renderItem(item, index) {
    let aImg = PET_PLACEHOLDER;
    if (item.petimageURL) {
      aImg = { uri: item.petimageURL };
    }
    return (
      <View style={style.itemView}>
        <FastImage
          source={aImg}
          style={style.img}
          resizeMode={FastImage.resizeMode.cover}
          children={
            <View style={style.btnView}>
              {!item.isAdopted && (
                <TouchableOpacity
                  style={style.editView}
                  onPress={() => this.onPressDelete(item)}
                >
                  <Image style={style.editIcon} source={CLOSE} />
                </TouchableOpacity>
              )}
              {!item.isAdopted && (
                <TouchableOpacity
                  style={style.editView}
                  onPress={() => this.onPressEdit(item)}
                >
                  <Image style={style.editIcon} source={PENCIL} />
                </TouchableOpacity>
              )}
            </View>
          }
        />
        <View style={style.rowView}>
          <View>
            <Text style={style.txtName}>{item.petname}</Text>
            <Text style={style.txtId}>Application ID: {item.adoptionid}</Text>
          </View>
          <TouchableOpacity
            disabled={item.interests === 0}
            style={style.countView(item.interests === 0)}
            onPress={() =>
              this.props.navigation.navigate('ApplicantsList', { item: item })
            }
          >
            <Text style={style.txtCount}>
              {item.interests}
              {item.interests === 1 ? ' Applicant' : ' Applicants'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  renderEmptyView() {
    return (
      <View style={style.emptyView}>
        <EmptyManageList navigation={this.props.navigation} />
      </View>
    );
  }

  renderList() {
    const { adoptionList } = this.state;
    return (
      <FlatList
        contentContainerStyle={{ paddingBottom: 100, flexGrow: 1 }}
        data={adoptionList}
        renderItem={({ item, index }) => this.renderItem(item, index)}
        keyExtractor={(item) => item.petid}
        ListEmptyComponent={() =>
          adoptionList && adoptionList.length <= 0
            ? this.renderEmptyView()
            : null
        }
      />
    );
  }

  render() {
    return (
      <View style={style.container}>
        <AppLoader loading={this.state.loading} />
        {this.renderList()}
      </View>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  itemView: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  img: {
    height: 240,
    width: '100%',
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
  rowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  countView: (isDisabled) => ({
    backgroundColor: isDisabled ? colours.txtGreyLight : colours.teal,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  }),
  txtName: {
    color: colours.txtGrey,
    fontSize: 18,
    fontFamily: fonts.PoppinsSemiBold,
    marginTop: 6,
  },
  txtId: {
    color: colours.txtGreyLight,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  },
  txtCount: {
    color: colours.white,
    paddingHorizontal: 20,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  },
  emptyView: {
    flex: 1,
    minHeight: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnView: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  editIcon: {
    width: 14,
    height: 14,
    tintColor: colours.teal,
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getAdoptionList: () => dispatch(getAdoptionList()),
  removeFromAdoption: (petId) => dispatch(removeFromAdoption(petId)),
});

export default connect(mapStateToPros, mapDispatchToPros)(AdoptionList);
