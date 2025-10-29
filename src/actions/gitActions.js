import AsyncStorage from '@react-native-async-storage/async-storage';
import { GET_BASE_URL, GET_BASE_URL_SUCCESS, GET_BASE_URL_FAIL } from './types';

export const getBaseUrl = () => {
  return async (dispatch) => {
    dispatch({ type: GET_BASE_URL });
    let url = `https://whizkerzconfigurl.s3.ap-south-1.amazonaws.com/config.json`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        if (aResponse.url) {
          await AsyncStorage.setItem('baseUrl', aResponse.url);
        }
        dispatch({
          type: GET_BASE_URL_SUCCESS,
          payload: aResponse,
        });
      } else {
        dispatch({
          type: GET_BASE_URL_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_BASE_URL_FAIL,
        payload: error,
      });
    }
  };
};
