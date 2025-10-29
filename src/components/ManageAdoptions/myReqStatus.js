import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import colours from '../../constants/colours';
import Icon from 'react-native-vector-icons/FontAwesome';
import { connect } from 'react-redux';
import { getMyReqList } from '../../actions/manageAdoptions';
import fonts from '../../constants/fonts';
import { PET_PLACEHOLDER } from '../../assets/images';
import AppLoader from '../common/appLoader';
import EmptyManageList from './emptyList';
import FastImage from 'react-native-fast-image';

class MyReqStatus extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      myReqList: [],
      myReqListErr: null,
    };
  }

  componentDidMount() {
    this.callApi();
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { manageAdoptionsReducer } = nextProps;
    let { loading, myReqList, myReqListErr } = prevState;
    if (manageAdoptionsReducer.loading != loading) {
      loading = manageAdoptionsReducer.loading;
    }
    if (manageAdoptionsReducer.myReqList != myReqList) {
      myReqList = manageAdoptionsReducer.myReqList;
    }
    if (manageAdoptionsReducer.myReqListErr != myReqListErr) {
      myReqListErr = manageAdoptionsReducer.myReqListErr;
    }

    return { loading, myReqList, myReqListErr };
  }

  callApi = () => {
    this.props.getMyReqList();
  };

  goToScreen(item) {
    this.props.navigation.navigate('FinalApproval', {
      interestid: item.petadoptionapplicationid,
      petName: item.petname,
      imgUrl: item.petimageURL,
      userName: item.username,
      petId: item.petId,
    });
  }

  renderItem(item, index) {
    let txtColor = colours.txtGreyLight;
    if (item.status === 'Approved') {
      txtColor = colours.teal;
    } else if (item.status === 'Rejected') {
      txtColor = colours.red;
    }
    let aImg = PET_PLACEHOLDER;
    if (item.petimageURL) {
      aImg = { uri: item.petimageURL };
    }
    return (
      <View style={style.itemView}>
        <FastImage source={aImg} style={style.img} />
        <View style={{ justifyContent: 'center' }}>
          <Text style={style.txtName}>{item.petname}</Text>
          <Text style={style.txtId}>
            Application Id: {item.petadoptionapplicationid}
          </Text>
          <TouchableOpacity
            onPress={() => this.goToScreen(item)}
            disabled={item.status !== 'Approved'}
          >
            <View style={style.status}>
              <Text style={style.txtStatus(txtColor)} numberOfLines={2}>
                {item.status}
              </Text>
              {item.status === 'Approved' && (
                <Icon
                  name={'chevron-right'}
                  style={style.backIcon}
                  size={12}
                  color={txtColor}
                />
              )}
            </View>
            {item.status === 'Approved' && (
              <Text style={style.txtConfirm}>Please confirm adoption</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  renderEmptyView() {
    return (
      <View style={style.emptyView}>
        <EmptyManageList isReq navigation={this.props.navigation} />
      </View>
    );
  }

  renderList() {
    const { myReqList } = this.state;
    return (
      <FlatList
        contentContainerStyle={{ paddingBottom: 100, flexGrow: 1 }}
        data={myReqList}
        renderItem={({ item, index }) => this.renderItem(item, index)}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() =>
          myReqList && myReqList.length <= 0 ? this.renderEmptyView() : null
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
    marginTop: 10,
    marginHorizontal: 20,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  img: {
    height: 140,
    width: 140,
    borderRadius: 20,
    marginRight: 20,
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
  },
  txtName: {
    color: colours.txtGrey,
    fontSize: 18,
    fontFamily: fonts.PoppinsSemiBold,
  },
  txtId: {
    color: colours.txtGrey,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
    marginVertical: 6,
  },
  status: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  txtStatus: (txtColor) => ({
    color: txtColor,
    fontSize: 14,
    fontFamily: fonts.PoppinsSemiBold,
    maxWidth: '80%',
  }),
  txtConfirm: {
    color: colours.teal,
    fontSize: 10,
    fontFamily: fonts.PoppinsRegular,
    marginTop: 4,
  },
  backIcon: {
    marginTop: 4,
    marginLeft: 10,
  },
  emptyView: {
    flex: 1,
    minHeight: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getMyReqList: () => dispatch(getMyReqList()),
});

export default connect(mapStateToPros, mapDispatchToPros)(MyReqStatus);
