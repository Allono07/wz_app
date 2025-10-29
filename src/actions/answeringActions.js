import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GET_PET_QS,
  GET_PET_QS_SUCCESS,
  GET_PET_QS_FAIL,
  ANSWER_PET_QS,
  ANSWER_PET_QS_SUCCESS,
  ANSWER_PET_QS_FAIL,
  ENTERED_ANSWERS,
  CLEAR_ENTERED_ANSWERS,
  LOGOUT_USER_SUCCESS,
} from './types';
import { getApiHeader, invalidSession } from '../constants/appFns';

export const clearAnswers = () => {
  return async (dispatch) => {
    dispatch({ type: CLEAR_ENTERED_ANSWERS });
  };
};

export const saveAnswers = (reqObj) => {
  return async (dispatch) => {
    dispatch({
      type: ENTERED_ANSWERS,
      payload: reqObj,
    });
  };
};

export const getPetQs = (petid) => {
  return async (dispatch) => {
    dispatch({ type: GET_PET_QS });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}getAdoptionQuestionsforPet?petid=${petid}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_PET_QS_SUCCESS,
          payload: aResponse.response.questionEntriesDto,
        });
      } else if (response.status === 401) {
        dispatch({
          type: LOGOUT_USER_SUCCESS,
          payload: true,
        });
        invalidSession();
      } else {
        dispatch({
          type: GET_PET_QS_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_PET_QS_FAIL,
        payload: error,
      });
    }
  };
};

export const saveAdoptionInterests = (reqObj) => {
  return async (dispatch) => {
    dispatch({ type: ANSWER_PET_QS });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}saveAdoptionInterestforPet`;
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
          type: ANSWER_PET_QS_SUCCESS,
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
          type: ANSWER_PET_QS_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: ANSWER_PET_QS_FAIL,
        payload: error,
      });
    }
  };
};
