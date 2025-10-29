import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GET_HOME_PETS_LIST,
  GET_HOME_PETS_LIST_SUCCESS,
  GET_HOME_PETS_LIST_FAIL,
  LOGOUT_USER_SUCCESS,
} from './types';
import { getApiHeader, invalidSession } from '../constants/appFns';

export const getHomePetsList = (page = 0, species) => {
  return async (dispatch) => {
    dispatch({ type: GET_HOME_PETS_LIST, isMore: page != 0 });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}getAllPets?page=${page}&size=10&speciesid=${species}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        if (aResponse.url) {
          AsyncStorage.setItem('baseUrl', aResponse.url);
        }
        dispatch({
          type: GET_HOME_PETS_LIST_SUCCESS,
          payload: aResponse.response,
          isMore: page != 0,
        });
      } else if (response.status === 401) {
        dispatch({
          type: LOGOUT_USER_SUCCESS,
          payload: true,
        });
        invalidSession();
      } else {
        dispatch({
          type: GET_HOME_PETS_LIST_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_HOME_PETS_LIST_FAIL,
        payload: error,
      });
    }
  };
};
