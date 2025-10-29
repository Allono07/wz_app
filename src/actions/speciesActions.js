import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GET_SPECIES,
  GET_SPECIES_SUCCESS,
  GET_SPECIES_FAIL,
  GET_SUB_SPECIES,
  GET_SUB_SPECIES_SUCCESS,
  GET_SUB_SPECIES_FAIL,
  GET_EVENTS,
  GET_EVENTS_SUCCESS,
  GET_EVENTS_FAIL,
  CREATE_PET_PROFILE,
  CREATE_PET_PROFILE_SUCCESS,
  CREATE_PET_PROFILE_FAIL,
  CREATE_PET_FOR_ADOPTION,
  CREATE_PET_FOR_ADOPTION_SUCCESS,
  CREATE_PET_FOR_ADOPTION_FAIL,
  EDIT_PET_FOR_ADOPTION,
  EDIT_PET_FOR_ADOPTION_SUCCESS,
  EDIT_PET_FOR_ADOPTION_FAIL,
  SAVE_PET_PROFILE_IMG,
  SAVE_PET_PROFILE_IMG_SUCCESS,
  SAVE_PET_PROFILE_IMG_FAIL,
  SAVE_PET_IMAGES,
  SAVE_PET_IMAGES_SUCCESS,
  SAVE_PET_IMAGES_FAIL,
  LOGOUT_USER_SUCCESS,
} from './types';
import { getApiHeader, invalidSession } from '../constants/appFns';

export const getSpecies = () => {
  return async (dispatch) => {
    dispatch({ type: GET_SPECIES });
    let baseUrl = await AsyncStorage.getItem('baseUrl');

    let url = `${baseUrl}/getAllSpecies`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_SPECIES_SUCCESS,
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
          type: GET_SPECIES_FAIL,
          payload: typeof aResponse.message === 'object' ? aResponse.message.message || JSON.stringify(aResponse.message) : aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_SPECIES_FAIL,
        payload: error.message || 'Network request failed',
      });
    }
  };
};

export const getSubSpecies = (speciesId) => {
  return async (dispatch) => {
    dispatch({ type: GET_SUB_SPECIES });
    let baseUrl = await AsyncStorage.getItem('baseUrl');

    let url = `${baseUrl}/getAllSubSpecies?speciesId=${speciesId}`;

    console.log('=== GET SUBSPECIES DEBUG ===');
    console.log('Base URL:', baseUrl);
    console.log('SubSpecies URL:', url);
    console.log('Species ID:', speciesId);

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });

      console.log('SubSpecies response status:', response.status);

      let aResponse = await response.json();
      console.log('SubSpecies response data:', aResponse);

      if (response.status === 200) {
        console.log('SubSpecies success - dispatching data:', aResponse.response);
        dispatch({
          type: GET_SUB_SPECIES_SUCCESS,
          payload: aResponse.response,
        });
      } else if (response.status === 401) {
        dispatch({
          type: LOGOUT_USER_SUCCESS,
          payload: true,
        });
        invalidSession();
      } else {
        console.log('SubSpecies failed with status:', response.status);
        dispatch({
          type: GET_SUB_SPECIES_FAIL,
          payload: typeof aResponse.message === 'object' ? aResponse.message.message || JSON.stringify(aResponse.message) : aResponse.message,
        });
      }
    } catch (error) {
      console.log('SubSpecies error caught:', error);
      dispatch({
        type: GET_SUB_SPECIES_FAIL,
        payload: error.message || 'Network request failed',
      });
    }
  };
};

export const getEvents = () => {
  return async (dispatch) => {
    dispatch({ type: GET_EVENTS });
    let baseUrl = await AsyncStorage.getItem('baseUrl');

    let url = `${baseUrl}/viewMedicalDocCreationPage`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_EVENTS_SUCCESS,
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
          type: GET_EVENTS_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_EVENTS_FAIL,
        payload: error,
      });
    }
  };
};

export const createPetAction = (reqObj) => {
  return async (dispatch) => {
    dispatch({ type: CREATE_PET_PROFILE });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/createPetProfile`;
    if (reqObj.includes('petid')) {
      url = `${baseUrl}/editPetProfile`;
    }
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: await getApiHeader(),
        body: reqObj,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: CREATE_PET_PROFILE_SUCCESS,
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
          type: CREATE_PET_PROFILE_FAIL,
          payload: aResponse.message ? aResponse.message : 'ISE',
        });
      }
    } catch (error) {
      dispatch({
        type: CREATE_PET_PROFILE_FAIL,
        payload: error,
      });
    }
  };
};

export const createPetForAdoption = (reqObj) => {
  return async (dispatch) => {
    dispatch({ type: CREATE_PET_FOR_ADOPTION });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/saveAllPetDetails`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: await getApiHeader(),
        body: reqObj,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: CREATE_PET_FOR_ADOPTION_SUCCESS,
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
          type: CREATE_PET_FOR_ADOPTION_FAIL,
          payload: aResponse.message ? aResponse.message : 'ISE',
        });
      }
    } catch (error) {
      dispatch({
        type: CREATE_PET_FOR_ADOPTION_FAIL,
        payload: error,
      });
    }
  };
};

export const editPetForAdoption = (reqObj) => {
  return async (dispatch) => {
    dispatch({ type: EDIT_PET_FOR_ADOPTION });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/editPetDetails`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: await getApiHeader(),
        body: reqObj,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: EDIT_PET_FOR_ADOPTION_SUCCESS,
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
          type: EDIT_PET_FOR_ADOPTION_FAIL,
          payload: aResponse.message ? aResponse.message : 'ISE',
        });
      }
    } catch (error) {
      dispatch({
        type: EDIT_PET_FOR_ADOPTION_FAIL,
        payload: error,
      });
    }
  };
};

export const savePetProfileImg = (file) => {
  return async (dispatch) => {
    dispatch({ type: SAVE_PET_PROFILE_IMG });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let sessionid = await AsyncStorage.getItem('sessionid');
    let url = `${baseUrl}/savePetProfileImagetoS3`;
    let headers = {
      'Content-Type': 'multipart/form-data',
      sessionId: sessionid,
    };
    let options = {
      headers: headers,
      method: 'POST',
    };
    options.body = new FormData();
    options.body.append('file', {
      uri: file,
      type: 'image/jpeg',
      name: `filename1.jpg`,
    });
    try {
      const response = await fetch(url, options);
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: SAVE_PET_PROFILE_IMG_SUCCESS,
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
          type: SAVE_PET_PROFILE_IMG_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: SAVE_PET_PROFILE_IMG_FAIL,
        payload: error,
      });
    }
  };
};

export const savePetImages = (files) => {
  return async (dispatch) => {
    dispatch({ type: SAVE_PET_IMAGES });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let sessionid = await AsyncStorage.getItem('sessionid');
    let url = `${baseUrl}/savePetImagestoS3`;
    let headers = {
      'Content-Type': 'multipart/form-data',
      sessionId: sessionid,
    };
    let options = {
      headers: headers,
      method: 'POST',
    };
    options.body = new FormData();
    files.forEach((item, i) => {
      options.body.append('filelist', {
        uri: item.img,
        type: 'image/jpeg',
        name: `filename${i}.jpg`,
      });
    });
    try {
      const response = await fetch(url, options);
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: SAVE_PET_IMAGES_SUCCESS,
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
          type: SAVE_PET_IMAGES_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: SAVE_PET_IMAGES_FAIL,
        payload: error,
      });
    }
  };
};
