import {
  GET_ALL_NOTIFICATIONS,
  GET_ALL_NOTIFICATIONS_SUCCESS,
  GET_ALL_NOTIFICATIONS_FAIL,
  GET_UNSEEN_NOTIF,
  GET_UNSEEN_NOTIF_SUCCESS,
  GET_UNSEEN_NOTIF_FAIL,
  CLEAR_ALL_NOTIF,
  CLEAR_ALL_NOTIF_SUCCESS,
  CLEAR_ALL_NOTIF_FAIL,
  SET_NOTIF_FLAG,
  SET_NOTIF_FLAG_SUCCESS,
  SET_NOTIF_FLAG_FAIL,
  DELETE_NOTIF,
  DELETE_NOTIF_SUCCESS,
  DELETE_NOTIF_FAIL,
  RESET_NOTIF_REDUCER
} from '../actions/types';

const initalState = {
  loading: false,
  notifList: null,
  notifListErr: null,
  unseenCount: null,
  clearAll: null,
  clearAllErr: null,
  setFlag: null,
  deleteNotif: null,
  deleteNotifErr: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_ALL_NOTIFICATIONS:
      return {
        ...state,
        loading: true,
        notifList: null,
        notifListErr: null,
      };
    case GET_ALL_NOTIFICATIONS_SUCCESS:
      return {
        ...state,
        loading: false,
        notifList: action.payload,
        notifListErr: null,
      };
    case GET_ALL_NOTIFICATIONS_FAIL:
      return {
        ...state,
        loading: false,
        notifList: null,
        notifListErr: action.payload,
      };
    case GET_UNSEEN_NOTIF:
      return {
        ...state,
        loading: true,
        unseenCount: null,
      };
    case GET_UNSEEN_NOTIF_SUCCESS:
      return {
        ...state,
        loading: false,
        unseenCount: action.payload,
      };
    case GET_UNSEEN_NOTIF_FAIL:
      return {
        ...state,
        loading: false,
        unseenCount: null,
      };
    case CLEAR_ALL_NOTIF:
      return {
        ...state,
        loading: true,
        clearAll: null,
        clearAllErr: null,
      };
    case CLEAR_ALL_NOTIF_SUCCESS:
      return {
        ...state,
        loading: false,
        clearAll: action.payload,
        clearAllErr: null,
      };
    case CLEAR_ALL_NOTIF_FAIL:
      return {
        ...state,
        loading: false,
        clearAll: null,
        clearAllErr: action.payload,
      };
    case SET_NOTIF_FLAG:
      return {
        ...state,
        loading: true,
        setFlag: null,
      };
    case SET_NOTIF_FLAG_SUCCESS:
      return {
        ...state,
        loading: false,
        setFlag: action.payload,
      };
    case SET_NOTIF_FLAG_FAIL:
      return {
        ...state,
        loading: false,
        setFlag: null,
      };

    case DELETE_NOTIF:
      return {
        ...state,
        loading: true,
        deleteNotif: null,
        deleteNotifErr: null,
      };
    case DELETE_NOTIF_SUCCESS:
      return {
        ...state,
        loading: false,
        deleteNotif: action.payload,
        deleteNotifErr: null,
      };
    case DELETE_NOTIF_FAIL:
      return {
        ...state,
        loading: false,
        deleteNotif: null,
        deleteNotifErr: action.payload,
      };
    case RESET_NOTIF_REDUCER:
      return { initalState };
    default:
      return state;
  }
};
