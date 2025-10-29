import React from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  TouchableWithoutFeedback,
} from 'react-native';
import styles from './styles';
import {
  getNotificationsList,
  clearAllNotif,
  setNotifFlag,
  getUnseenNotifCount,
  deleteNotificApi,
} from '../../actions/notifActions';
import { connect } from 'react-redux';
import AppLoader from '../common/appLoader';
import { LOGO_WHITE, NO_NOTIFICATIONS } from '../../assets/images';
import EmptyList from './emptyList';
import moment from 'moment';
import colours from '../../constants/colours';
import RoundedBtn from '../common/roundedBtn';
import { SwipeListView } from 'react-native-swipe-list-view';

class NotificationsComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: null,
      notifList: [],
      notifListErr: null,
      clearAll: null,
      clearAllErr: null,
      setFlag: null,
      deleteNotif: null,
      deleteNotifErr: null,
    };
  }

  componentDidMount() {
    this.callApi();
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { notificationReducer } = nextProps;
    let {
      loading,
      notifList,
      notifListErr,
      clearAll,
      clearAllErr,
      setFlag,
      deleteNotif,
      deleteNotifErr,
    } = prevState;
    if (notificationReducer.loading != loading) {
      loading = notificationReducer.loading;
    }
    if (notificationReducer.notifList != notifList) {
      notifList = notificationReducer.notifList;
    }
    if (notificationReducer.notifListErr != notifListErr) {
      notifListErr = notificationReducer.notifListErr;
    }
    if (notificationReducer.clearAll != clearAll) {
      clearAll = notificationReducer.clearAll;
      notifList = [];
    }
    if (notificationReducer.notifListErr != notifListErr) {
      clearAllErr = notificationReducer.clearAllErr;
    }
    if (notificationReducer.setFlag != setFlag) {
      setFlag = notificationReducer.setFlag;
    }
    if (notificationReducer.deleteNotif != deleteNotif) {
      deleteNotif = notificationReducer.deleteNotif;
    }
    if (notificationReducer.deleteNotifErr != deleteNotifErr) {
      deleteNotifErr = notificationReducer.deleteNotifErr;
    }
    return {
      loading,
      notifList,
      notifListErr,
      clearAll,
      clearAllErr,
      setFlag,
      deleteNotif,
      deleteNotifErr,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let {
      notifList,
      notifListErr,
      clearAll,
      clearAllErr,
      setFlag,
      deleteNotif,
    } = this.state;
    if (notifList != prevState.notifList) {
    } else if (notifListErr && notifListErr != prevState.notifListErr) {
      Alert.alert('', notifListErr);
    }
    if (clearAll != prevState.clearAll) {
      this.callApi();
      this.props.getUnseenNotifCount();
    } else if (clearAllErr && clearAllErr != prevState.clearAllErr) {
      Alert.alert('', clearAllErr);
    } else if (setFlag && setFlag != prevState.setFlag) {
      this.props.getUnseenNotifCount();
    } else if (deleteNotif && deleteNotif != prevState.deleteNotif) {
      this.callApi();
    }
  }

  callApi = () => {
    this.props.getNotificationsList();
  };

  onDeleteItem = (item) => {
    this.props.deleteNotificApi(item.notificationid);
  };

  onPressItem = (item) => {
    if (!item.isRead) {
      this.props.setNotifFlag(item.notificationid);
    }
    //Arun:: Commenting redirection for now.
    // if (item.notificationtype === 'ADOPTION_INTEREST_APPROVAL') {
    //   this.props.navigation.navigate('FinalApproval', {
    //     interestid: item.notificationredirectionid,
    //     petName: item.petname,
    //     imgUrl: item.petimageURL,
    //     userName: item.userName,
    //   });
    // } else if (item.notificationtype === 'INTEREST_ANSWERS') {
    //   this.props.navigation.navigate('InterestsAnswers', {
    //     interestid: item.notificationredirectionid,
    //     userName: item.userName,
    //     imgUrl: item.petImgUrl,
    //     userImgUrl: item.userImgUrl,
    //   });
    // }
  };

  renderItem(item, index) {
    return (
      <TouchableWithoutFeedback onPress={() => this.onPressItem(item)}>
        <View style={styles.notifView(item.isRead)}>
          <View style={styles.notifImgView}>
            <Image
              source={LOGO_WHITE}
              style={styles.notifImg}
              resizeMode="contain"
            />
          </View>
          <View style={styles.notifContainer}>
            <Text style={styles.txtNotif} numberOfLines={3}>
              {item.content}
            </Text>
            <Text style={styles.txtDate}>
              {moment(item.createdDateinmillis).format('DD MMM')} at{' '}
              {moment(item.createdDateinmillis).format('HH:mm')}
            </Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }

  renderList() {
    const { notifList } = this.state;
    return (
      <SwipeListView
        contentContainerStyle={{ paddingBottom: 20 }}
        disableRightSwipe
        disableLeftSwipe={false}
        data={notifList}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => this.renderItem(item, index)}
        keyExtractor={(item) => item.notificationid}
        renderHiddenItem={(data, rowMap) => {
          return (
            <TouchableOpacity
              style={styles.viewDelete}
              onPress={() => this.onDeleteItem(data.item)}
            >
              <Text style={styles.txtDelete}>Delete</Text>
            </TouchableOpacity>
          );
        }}
        leftOpenValue={0}
        rightOpenValue={-75}
      />
    );
  }

  renderEmptyList() {
    const { loading } = this.state;
    if (loading) return null;
    return (
      <EmptyList img={NO_NOTIFICATIONS} txt="You have no notifications yet" />
    );
  }

  render() {
    const { notifList, loading } = this.state;
    return (
      <SafeAreaView style={styles.container}>
        <AppLoader loading={loading} />
        {notifList && notifList.length > 0
          ? this.renderList()
          : this.renderEmptyList()}
        {notifList && notifList.length > 0 ? (
          <RoundedBtn
            title="Clear All"
            bgColor={colours.teal}
            txtColor={colours.white}
            onPress={() => this.props.clearAllNotif()}
          />
        ) : null}
      </SafeAreaView>
    );
  }
}

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getNotificationsList: () => dispatch(getNotificationsList()),
  setNotifFlag: (notifId) => dispatch(setNotifFlag(notifId)),
  deleteNotificApi: (notifId) => dispatch(deleteNotificApi(notifId)),
  clearAllNotif: () => dispatch(clearAllNotif()),
  getUnseenNotifCount: () => dispatch(getUnseenNotifCount()),
});

export default connect(
  mapStateToPros,
  mapDispatchToPros
)(NotificationsComponent);
