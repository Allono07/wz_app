import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GET_BASE_CONFIG,
  GET_BASE_CONFIG_SUCCESS,
  GET_BASE_CONFIG_FAIL,
  LOGOUT_USER_SUCCESS,
} from './types';
import { invalidSession } from '../constants/appFns';

export const getBaseConfig = () => {
  return async (dispatch) => {
    dispatch({ type: GET_BASE_CONFIG });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    if (!baseUrl) {
      console.error('No baseUrl found in AsyncStorage');
      dispatch({
        type: GET_BASE_CONFIG_FAIL,
        payload: 'No baseUrl configured',
      });
      return;
    }
    let url = `${baseUrl}/getBgImagesandConfig`;
    console.log('Fetching config from:', url);
    try {
      console.log('Making fetch request...');
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          sessionId: '60393f3d-ea5c-44ba-b1bb-e506d0d0021e', //Arun ::  temporary
        },
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_BASE_CONFIG_SUCCESS,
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
          type: GET_BASE_CONFIG_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      console.error('Failed to fetch config:', error);
      dispatch({
        type: GET_BASE_CONFIG_FAIL,
        payload: error.message || 'Network request failed',
      });
    }
  };
};
