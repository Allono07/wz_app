import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GET_SAVED_PETS,
  GET_SAVED_PETS_SUCCESS,
  GET_SAVED_PETS_FAIL,
  DELETE_PET,
  DELETE_PET_SUCCESS,
  DELETE_PET_FAIL,
  LOGOUT_USER_SUCCESS,
} from './types';
import { getApiHeader, invalidSession } from '../constants/appFns';

export const getSavedPets = (page = 0) => {
  return async (dispatch) => {
    dispatch({ type: GET_SAVED_PETS, isMore: page != 0 });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}getAllPetsforUser?page=${page}&size=10`;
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
          type: GET_SAVED_PETS_SUCCESS,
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
          type: GET_SAVED_PETS_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_SAVED_PETS_FAIL,
        payload: error,
      });
    }
  };
};

export const deletePetProfile = (petId) => {
  return async (dispatch) => {
    dispatch({ type: DELETE_PET });
    let req = JSON.stringify({
      petid: petId,
    });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}deletePetProfile`;
    try {
      const response = await fetch(url, {
        method: 'DELETE',
        headers: await getApiHeader(),
        body: req,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: DELETE_PET_SUCCESS,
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
          type: DELETE_PET_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: DELETE_PET_FAIL,
        payload: error,
      });
    }
  };
};
