import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GET_ADOPTION_LIST,
  GET_ADOPTION_LIST_SUCCESS,
  GET_ADOPTION_LIST_FAIL,
  GET_MY_REQ_LIST,
  GET_MY_REQ_LIST_SUCCESS,
  GET_MY_REQ_LIST_FAIL,
  GET_APPLICANTS_LIST,
  GET_APPLICANTS_LIST_SUCCESS,
  GET_APPLICANTS_LIST_FAIL,
  GET_INTERESTS_ANSWERS,
  GET_INTERESTS_ANSWERS_SUCCESS,
  GET_INTERESTS_ANSWERS_FAIL,
  RESPOND_TO_INTEREST,
  RESPOND_TO_INTEREST_SUCCESS,
  RESPOND_TO_INTEREST_FAIL,
  DO_FINAL_APPROVAL,
  DO_FINAL_APPROVAL_SUCCESS,
  DO_FINAL_APPROVAL_FAIL,
  REMOVE_FROM_ADOPTION,
  REMOVE_FROM_ADOPTION_SUCCESS,
  REMOVE_FROM_ADOPTION_FAIL,
  LOGOUT_USER_SUCCESS,
} from './types';
import { getApiHeader, invalidSession } from '../constants/appFns';

export const getAdoptionList = () => {
  return async (dispatch) => {
    dispatch({ type: GET_ADOPTION_LIST });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}getAdoptionApplicationsList`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_ADOPTION_LIST_SUCCESS,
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
          type: GET_ADOPTION_LIST_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_ADOPTION_LIST_FAIL,
        payload: error,
      });
    }
  };
};

export const getApplicantsList = (petid) => {
  return async (dispatch) => {
    dispatch({ type: GET_APPLICANTS_LIST });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}getAdoptionInterestsDetailsforPet?petid=${petid}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_APPLICANTS_LIST_SUCCESS,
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
          type: GET_APPLICANTS_LIST_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_APPLICANTS_LIST_FAIL,
        payload: error,
      });
    }
  };
};

export const getMyReqList = () => {
  return async (dispatch) => {
    dispatch({ type: GET_MY_REQ_LIST });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}getAdoptionRequestStatus`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_MY_REQ_LIST_SUCCESS,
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
          type: GET_MY_REQ_LIST_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_MY_REQ_LIST_FAIL,
        payload: error,
      });
    }
  };
};

export const getInterestAnswers = (interestid) => {
  return async (dispatch) => {
    dispatch({ type: GET_INTERESTS_ANSWERS });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}getAdoptionInterestAnswers?interestid=${interestid}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_INTERESTS_ANSWERS_SUCCESS,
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
          type: GET_INTERESTS_ANSWERS_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_INTERESTS_ANSWERS_FAIL,
        payload: error,
      });
    }
  };
};

export const respondToInterest = (reqObj) => {
  return async (dispatch) => {
    dispatch({ type: RESPOND_TO_INTEREST });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}approvePetAdoptionApplication`;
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
          type: RESPOND_TO_INTEREST_SUCCESS,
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
          type: RESPOND_TO_INTEREST_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: RESPOND_TO_INTEREST_FAIL,
        payload: error,
      });
    }
  };
};

export const doFinalApproval = (reqObj) => {
  return async (dispatch) => {
    dispatch({ type: DO_FINAL_APPROVAL });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}confirmPetAdoptionApplication`;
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
          type: DO_FINAL_APPROVAL_SUCCESS,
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
          type: DO_FINAL_APPROVAL_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: DO_FINAL_APPROVAL_FAIL,
        payload: error,
      });
    }
  };
};

export const removeFromAdoption = (petid) => {
  return async (dispatch) => {
    dispatch({ type: REMOVE_FROM_ADOPTION });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}removePetFromAdoption`;
    let req = JSON.stringify({ petid });
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: await getApiHeader(),
        body: req,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: REMOVE_FROM_ADOPTION_SUCCESS,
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
          type: REMOVE_FROM_ADOPTION_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: REMOVE_FROM_ADOPTION_FAIL,
        payload: error,
      });
    }
  };
};
