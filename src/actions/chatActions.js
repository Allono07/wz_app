import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GET_CHAT_LIST,
  GET_CHAT_LIST_SUCCESS,
  GET_CHAT_LIST_FAIL,
  GET_USER_CHAT,
  GET_USER_CHAT_SUCCESS,
  GET_USER_CHAT_FAIL,
  SEND_MSG,
  SEND_MSG_SUCCESS,
  SEND_MSG_FAIL,
  BLOCK_CHAT,
  BLOCK_CHAT_SUCCESS,
  BLOCK_CHAT_FAIL,
  RESET_USER_CHAT,
  LOGOUT_USER_SUCCESS,
} from './types';
import { getApiHeader, invalidSession } from '../constants/appFns';

export const resetUserChat = () => {
  return async (dispatch) => {
    dispatch({
      type: RESET_USER_CHAT,
      payload: true,
    });
  };
};

export const getChatList = () => {
  return async (dispatch) => {
    dispatch({ type: GET_CHAT_LIST });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/api/messages/listofchats`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_CHAT_LIST_SUCCESS,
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
          type: GET_CHAT_LIST_FAIL,
          payload: typeof aResponse.message === 'object' ? aResponse.message.message || JSON.stringify(aResponse.message) : aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_CHAT_LIST_FAIL,
        payload: error.message || 'Network request failed',
      });
    }
  };
};

export const getUserChat = (interestId) => {
  return async (dispatch) => {
    dispatch({ type: GET_USER_CHAT });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/api/messages/getChatForAdoptionApplication?petadoptionapplid=${interestId}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_USER_CHAT_SUCCESS,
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
          type: GET_USER_CHAT_FAIL,
          payload: typeof aResponse.message === 'object' ? aResponse.message.message || JSON.stringify(aResponse.message) : aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_USER_CHAT_FAIL,
        payload: error.message || 'Network request failed',
      });
    }
  };
};

export const sendMsg = (reqObj) => {
  return async (dispatch) => {
    dispatch({ type: SEND_MSG });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/api/messages/sendchatmessage`;
    let req = JSON.stringify(reqObj);
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: await getApiHeader(),
        body: req,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: SEND_MSG_SUCCESS,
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
          type: SEND_MSG_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: SEND_MSG_FAIL,
        payload: error,
      });
    }
  };
};

export const blockChat = (petadoptionapplId, isUnblock) => {
  return async (dispatch) => {
    dispatch({ type: BLOCK_CHAT });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/api/messages/blockChatwithUser`;
    if (isUnblock) {
      url = `${baseUrl}/api/messages/unblockChatwithUser`;
    }
    let req = JSON.stringify({ petadoptionapplId });
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: await getApiHeader(),
        body: req,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: BLOCK_CHAT_SUCCESS,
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
          type: BLOCK_CHAT_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: BLOCK_CHAT_FAIL,
        payload: error,
      });
    }
  };
};
