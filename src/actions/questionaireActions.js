import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GET_ADOPTER_QS,
  GET_ADOPTER_QS_SUCCESS,
  GET_ADOPTER_QS_FAIL,
  SAVE_ADOPTER_QS,
  SAVE_ADOPTER_QS_SUCCESS,
  SAVE_ADOPTER_QS_FAIL,
  LOGOUT_USER_SUCCESS,
} from './types';
import { getApiHeader, invalidSession } from '../constants/appFns';

export const getAdopterQs = () => {
  return async (dispatch) => {
    dispatch({ type: GET_ADOPTER_QS });
    let baseUrl = await AsyncStorage.getItem('baseUrl');

    let url = `${baseUrl}/getSelectedQuestionsForuser`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_ADOPTER_QS_SUCCESS,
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
          type: GET_ADOPTER_QS_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_ADOPTER_QS_FAIL,
        payload: error,
      });
    }
  };
};

export const saveAdopterQs = (reqObj) => {
  return async (dispatch) => {
    dispatch({ type: SAVE_ADOPTER_QS });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/saveAdoptionQuestionsforUser`;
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
          type: SAVE_ADOPTER_QS_SUCCESS,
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
          type: SAVE_ADOPTER_QS_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: SAVE_ADOPTER_QS_FAIL,
        payload: error,
      });
    }
  };
};
