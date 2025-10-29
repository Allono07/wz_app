import AsyncStorage from '@react-native-async-storage/async-storage';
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
  LOGOUT_USER_SUCCESS,
} from './types';
import { getApiHeader, invalidSession } from '../constants/appFns';

export const getNotificationsList = () => {
  return async (dispatch) => {
    dispatch({ type: GET_ALL_NOTIFICATIONS });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/api/messages/getAllNotifications`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_ALL_NOTIFICATIONS_SUCCESS,
          payload: aResponse.response,
        });
      } else if (response.status === 401) {
        dispatch({
          type: LOGOUT_USER_SUCCESS,
          payload: true,
        });
        invalidSession();
      } else {
        dispatch({
          type: GET_ALL_NOTIFICATIONS_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_ALL_NOTIFICATIONS_FAIL,
        payload: error,
      });
    }
  };
};

export const getUnseenNotifCount = () => {
  return async (dispatch) => {
    dispatch({ type: GET_UNSEEN_NOTIF });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/api/messages/getcountOfUnseenNotifications`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_UNSEEN_NOTIF_SUCCESS,
          payload: aResponse.response,
        });
      } else if (response.status === 401) {
        dispatch({
          type: LOGOUT_USER_SUCCESS,
          payload: true,
        });
        invalidSession();
      } else {
        dispatch({
          type: GET_UNSEEN_NOTIF_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_UNSEEN_NOTIF_FAIL,
        payload: error,
      });
    }
  };
};

export const setNotifFlag = (notifId) => {
  return async (dispatch) => {
    dispatch({ type: SET_NOTIF_FLAG });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/api/messages/setNotificationFlag`;
    let req = JSON.stringify({
      notificationid: notifId,
    });
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: await getApiHeader(),
        body: req,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: SET_NOTIF_FLAG_SUCCESS,
          payload: aResponse.response,
        });
      } else if (response.status === 401) {
        dispatch({
          type: LOGOUT_USER_SUCCESS,
          payload: true,
        });
        invalidSession();
      } else {
        dispatch({
          type: SET_NOTIF_FLAG_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: SET_NOTIF_FLAG_FAIL,
        payload: error,
      });
    }
  };
};

export const deleteNotificApi = (notifId) => {
  return async (dispatch) => {
    dispatch({ type: DELETE_NOTIF });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/api/messages/deleteNotification`;
    let req = JSON.stringify({
      notificationid: notifId,
    });
    try {
      const response = await fetch(url, {
        method: 'DELETE',
        headers: await getApiHeader(),
        body: req,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: DELETE_NOTIF_SUCCESS,
          payload: true,
        });
      } else if (response.status === 401) {
        dispatch({
          type: LOGOUT_USER_SUCCESS,
          payload: true,
        });
        invalidSession();
      } else {
        dispatch({
          type: DELETE_NOTIF_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: DELETE_NOTIF_FAIL,
        payload: error,
      });
    }
  };
};

export const clearAllNotif = () => {
  return async (dispatch) => {
    dispatch({ type: CLEAR_ALL_NOTIF });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/api/messages/clearAllNotifications`;
    try {
      const response = await fetch(url, {
        method: 'DELETE',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: CLEAR_ALL_NOTIF_SUCCESS,
          payload: aResponse.response,
        });
      } else if (response.status === 401) {
        dispatch({
          type: LOGOUT_USER_SUCCESS,
          payload: true,
        });
        invalidSession();
      } else {
        dispatch({
          type: CLEAR_ALL_NOTIF_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: CLEAR_ALL_NOTIF_FAIL,
        payload: error,
      });
    }
  };
};
