import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  GET_PET_DOC,
  GET_PET_DOC_SUCCESS,
  GET_PET_DOC_FAIL,
  GET_DOC_FILES,
  GET_DOC_FILES_SUCCESS,
  GET_DOC_FILES_FAIL,
  SAVE_MED_PRESC,
  SAVE_MED_PRESC_SUCCESS,
  SAVE_MED_PRESC_FAIL,
  SAVE_MED_PHOT,
  SAVE_MED_PHOT_SUCCESS,
  SAVE_MED_PHOT_FAIL,
  SAVE_MED_XRAY,
  SAVE_MED_XRAY_SUCCESS,
  SAVE_MED_XRAY_FAIL,
  CREATE_MED_DOC,
  CREATE_MED_DOC_SUCCESS,
  CREATE_MED_DOC_FAIL,
  RESET_CREATE_MED_DOC,
  LOGOUT_USER_SUCCESS,
} from './types';
import { getApiHeader, invalidSession } from '../constants/appFns';
import { v4 as uuidv4 } from 'uuid';

export const resetCreateMedDoc = () => {
  return async (dispatch) => {
    dispatch({
      type: RESET_CREATE_MED_DOC,
      payload: true,
    });
  };
};

export const getPetDoc = (petId) => {
  return async (dispatch) => {
    dispatch({ type: GET_PET_DOC });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/getAllMedicalDetailsForPet?petid=${petId}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_PET_DOC_SUCCESS,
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
          type: GET_PET_DOC_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_PET_DOC_FAIL,
        payload: error,
      });
    }
  };
};

export const getDocFiles = (medicalDocId) => {
  return async (dispatch) => {
    dispatch({ type: GET_DOC_FILES });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/getMedicalDocumentation?medicalDocId=${medicalDocId}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_DOC_FILES_SUCCESS,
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
          type: GET_DOC_FILES_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_DOC_FILES_FAIL,
        payload: error,
      });
    }
  };
};

export const saveMedPrescFiles = (files) => {
  return async (dispatch) => {
    dispatch({ type: SAVE_MED_PRESC });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let sessionid = await AsyncStorage.getItem('sessionid');
    let url = `${baseUrl}/savePetMedicalImagestoS3`;
    let headers = {
      'Content-Type': 'multipart/form-data',
      sessionId: sessionid,
    };
    let options = {
      headers: headers,
      method: 'POST',
    };
    console.log('presc files', files);

    options.body = new FormData();
    files.forEach((item, i) => {
      const generatedUuid = uuidv4();
      options.body.append('filelist', {
        uri: item,
        type: 'image/jpeg',
        name: `filename${generatedUuid}.jpg`,
      });
    });
    try {
      const response = await fetch(url, options);
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: SAVE_MED_PRESC_SUCCESS,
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
          type: SAVE_MED_PRESC_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: SAVE_MED_PRESC_FAIL,
        payload: error,
      });
    }
  };
};

export const saveMedPhotFiles = (files) => {
  return async (dispatch) => {
    dispatch({ type: SAVE_MED_PHOT });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let sessionid = await AsyncStorage.getItem('sessionid');
    let url = `${baseUrl}/savePetMedicalImagestoS3`;
    let headers = {
      'Content-Type': 'multipart/form-data',
      sessionId: sessionid,
    };
    let options = {
      headers: headers,
      method: 'POST',
    };
    console.log('phot files', files);

    options.body = new FormData();
    files.forEach((item, i) => {
      const generatedUuid = uuidv4();
      options.body.append('filelist', {
        uri: item,
        type: 'image/jpeg',
        name: `filename${generatedUuid}.jpg`,
      });
    });
    try {
      const response = await fetch(url, options);
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: SAVE_MED_PHOT_SUCCESS,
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
          type: SAVE_MED_PHOT_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: SAVE_MED_PHOT_FAIL,
        payload: error,
      });
    }
  };
};

export const saveMedXrayFiles = (files) => {
  return async (dispatch) => {
    dispatch({ type: SAVE_MED_XRAY });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let sessionid = await AsyncStorage.getItem('sessionid');
    let url = `${baseUrl}/savePetMedicalImagestoS3`;
    let headers = {
      'Content-Type': 'multipart/form-data',
      sessionId: sessionid,
    };
    let options = {
      headers: headers,
      method: 'POST',
    };
    console.log('xray files', files);
    options.body = new FormData();
    files.forEach((item, i) => {
      const generatedUuid = uuidv4();
      options.body.append('filelist', {
        uri: item,
        type: 'image/jpeg',
        name: `filename${generatedUuid}.jpg`,
      });
    });
    try {
      const response = await fetch(url, options);
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: SAVE_MED_XRAY_SUCCESS,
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
          type: SAVE_MED_XRAY_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: SAVE_MED_XRAY_FAIL,
        payload: error,
      });
    }
  };
};

export const createMedDoc = (reqObj, isEdit = false) => {
  return async (dispatch) => {
    dispatch({ type: CREATE_MED_DOC });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/createMedicalDetailsEntry`;
    if (isEdit) {
      url = `${baseUrl}/editPetMedicalDocumentation`;
    }
    let req = JSON.stringify(reqObj);
    console.log('createMedicalDetailsEntry', url, req);
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: await getApiHeader(),
        body: req,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: CREATE_MED_DOC_SUCCESS,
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
          type: CREATE_MED_DOC_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: CREATE_MED_DOC_FAIL,
        payload: error,
      });
    }
  };
};
