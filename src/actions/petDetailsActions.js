import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GET_PET_DETAILS,
  GET_PET_DETAILS_SUCCESS,
  GET_PET_DETAILS_FAIL,
  RESET_GET_PET_DETAILS,
  LOGOUT_USER_SUCCESS
} from './types';
import { getApiHeader, invalidSession } from '../constants/appFns';

export const resetPetDetails = () => {
  return async (dispatch) => {
    dispatch({
      type: RESET_GET_PET_DETAILS,
      payload: true,
    });
  };
};

export const getPetDetails = (petid) => {
  return async (dispatch) => {
    dispatch({ type: GET_PET_DETAILS });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}getAllPetDetails?petid=${petid}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });

      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_PET_DETAILS_SUCCESS,
          payload: aResponse.response,
        });} else if (response.status === 401) {
          dispatch({
            type: LOGOUT_USER_SUCCESS,
            payload: true,
          });
          invalidSession();
      } else {
        dispatch({
          type: GET_PET_DETAILS_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_PET_DETAILS_FAIL,
        payload: error,
      });
    }
  };
};
