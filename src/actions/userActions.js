import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  REGISTER_USER,
  REGISTER_USER_SUCCESS,
  REGISTER_USER_FAIL,
  LOGIN_USER,
  LOGIN_USER_SUCCESS,
  LOGIN_USER_FAIL,
  RESEND_LINK,
  RESEND_LINK_SUCCESS,
  RESEND_LINK_FAIL,
  RESET_PW,
  RESET_PW_SUCCESS,
  RESET_PW_FAIL,
  UPDATE_USER,
  UPDATE_USER_SUCCESS,
  UPDATE_USER_FAIL,
  UPDATE_PASSWORD,
  UPDATE_PASSWORD_SUCCESS,
  UPDATE_PASSWORD_FAIL,
  SAVE_USER_IMAGE,
  SAVE_USER_IMAGE_SUCCESS,
  SAVE_USER_IMAGE_FAIL,
  GET_USER_DETAILS,
  GET_USER_DETAILS_SUCCESS,
  GET_USER_DETAILS_FAIL,
  LOGOUT_USER,
  LOGOUT_USER_SUCCESS,
  LOGOUT_USER_FAIL,
  DELETE_USER,
  DELETE_USER_SUCCESS,
  DELETE_USER_FAIL,
  RESET_GET_PET_DETAILS,
  RESET_HOME_REDUCER,
  RESET_ANSWER_REDUCER,
  RESET_DOC_REDUCER,
  RESET_MANAGE_ADOPTION_REDUCER,
  RESET_NOTIF_REDUCER,
  RESET_QS_REDUCER,
  RESET_SAVED_PET_REDUCER,
  RESET_SPECIES_REDUCER,
} from './types';
import { getApiHeader, invalidSession } from '../constants/appFns';
import Logger from '../utils/logger';

export const registerUser = (userName, email, password) => {
  return async (dispatch) => {
    dispatch({ type: REGISTER_USER });
    let req = JSON.stringify({
      email: email,
      password: password,
      userName: userName,
    });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/register`;

    // Enhanced logging for registration
    console.log('=== ACCOUNT REGISTRATION REQUEST ===');
    console.log('Timestamp:', new Date().toISOString());
    console.log('Base URL:', baseUrl);
    console.log('Register URL:', url);
    console.log('Request Headers:', {
      'Content-Type': 'application/json',
    });
    console.log('Request Body:', req);
    console.log('Parsed Request:', {
      email: email,
      password: password,
      userName: userName,
    });
    console.log('=====================================');

    // Also use Logger utility if available
    try {
      Logger.log('REGISTRATION_REQUEST', {
        url: url,
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: req,
        timestamp: new Date().toISOString(),
      });
    } catch (logError) {
      console.log('Logger not available:', logError);
    }

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: req,
      });

      // Log response details
      console.log('=== ACCOUNT REGISTRATION RESPONSE ===');
      console.log('Response Status:', response.status);
      console.log('Response Headers:', {
        'Content-Type': response.headers.get('Content-Type'),
        'Content-Length': response.headers.get('Content-Length'),
      });

      let aResponse = await response.json();
      console.log('Response Body:', aResponse);
      console.log('=====================================');

      if (response.status === 200) {
        console.log('✓ Registration successful');
        dispatch({
          type: REGISTER_USER_SUCCESS,
          payload: aResponse,
        });
      } else {
        console.log('✗ Registration failed with status:', response.status);
        dispatch({
          type: REGISTER_USER_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      console.log('=== ACCOUNT REGISTRATION ERROR ===');
      console.log('Error:', error);
      console.log('Error Message:', error.message);
      console.log('Error Stack:', error.stack);
      console.log('==================================');
      dispatch({
        type: REGISTER_USER_FAIL,
        payload: error,
      });
    }
  };
};

export const loginUser = (email, password) => {
  return async (dispatch) => {
    dispatch({ type: LOGIN_USER });
    let req = JSON.stringify({
      email: email,
      password: password,
    });
    let baseUrl = await AsyncStorage.getItem('baseUrl');

    let url = `${baseUrl}/login`;

    // Enhanced logging for debugging
    console.log('=== LOGIN DEBUG ===');
    console.log('Base URL:', baseUrl);
    console.log('Login URL:', url);
    console.log('Request body:', req);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: req,
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);

      let aResponse = await response.json();
      console.log('Response data:', aResponse);

      if (response.status === 200) {
        console.log('Login successful');
        dispatch({
          type: LOGIN_USER_SUCCESS,
          payload: aResponse.response,
        });
      } else {
        console.log('Login failed with status:', response.status);
        console.log('Error response:', aResponse);

        let errorMessage;
        if (typeof aResponse.message === 'object') {
          errorMessage = aResponse.message.message || JSON.stringify(aResponse.message);
        } else {
          errorMessage = aResponse.message || 'Login failed';
        }

        console.log('Processed error message:', errorMessage);

        dispatch({
          type: LOGIN_USER_FAIL,
          payload: errorMessage,
        });
      }
    } catch (error) {
      console.log('Login error caught:', error);
      console.log('Error type:', typeof error);
      console.log('Error message:', error.message);

      let errorMessage;
      if (error.message) {
        errorMessage = error.message;
      } else if (typeof error === 'object') {
        errorMessage = JSON.stringify(error);
      } else {
        errorMessage = String(error);
      }

      dispatch({
        type: LOGIN_USER_FAIL,
        payload: errorMessage,
      });
    }
  };
};

export const resendLink = (email) => {
  return async (dispatch) => {
    dispatch({ type: RESEND_LINK });
    let req = JSON.stringify({
      email: email,
    });
    let baseUrl = await AsyncStorage.getItem('baseUrl');

    let url = `${baseUrl}/resendActivationLink`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: req,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: RESEND_LINK_SUCCESS,
          payload: aResponse,
        });
      } else {
        dispatch({
          type: RESEND_LINK_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: RESEND_LINK_FAIL,
        payload: error,
      });
    }
  };
};

export const resetPw = (email) => {
  return async (dispatch) => {
    dispatch({ type: RESET_PW });
    let req = JSON.stringify({
      email: email,
    });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/forgotPassword`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: req,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: RESET_PW_SUCCESS,
          payload: aResponse,
        });
      } else {
        dispatch({
          type: RESET_PW_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: RESET_PW_FAIL,
        payload: error,
      });
    }
  };
};

export const updateUser = (name, email, profimageurl, preference) => {
  return async (dispatch) => {
    dispatch({ type: UPDATE_USER });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/updateUserDetails`;
    let reqBody = {};
    if (name) {
      reqBody.username = name;
    }
    if (email) {
      reqBody.emailid = email;
    }
    if (profimageurl) {
      reqBody.profimageurl = profimageurl;
    }
    if (preference) {
      reqBody.preference = preference;
    }
    let req = JSON.stringify(reqBody);

    // Log preference update request
    console.log('=== UPDATE USER PREFERENCE ===');
    console.log('Endpoint:', url);
    console.log('Request Body:', req);
    console.log('Preference:', preference);
    console.log('==============================');

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: await getApiHeader(),
        body: req,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        console.log('✓ Preference updated successfully');
        dispatch({
          type: UPDATE_USER_SUCCESS,
          payload: aResponse.response,
        });
      } else if (response.status === 401) {
        dispatch({
          type: LOGOUT_USER_SUCCESS,
          payload: true,
        });
        invalidSession();
      } else {
        console.log('✗ Preference update failed');
        dispatch({
          type: UPDATE_USER_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      console.log('✗ Preference update error:', error);
      dispatch({
        type: UPDATE_USER_FAIL,
        payload: error,
      });
    }
  };
};

export const updatePassword = (oldPw, newPw) => {
  return async (dispatch) => {
    dispatch({ type: UPDATE_PASSWORD });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/updatePassword`;
    let req = JSON.stringify({
      currentPwd: oldPw,
      newPwd: newPw,
      confirmnewPwd: newPw,
    });
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: await getApiHeader(),
        body: req,
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: UPDATE_PASSWORD_SUCCESS,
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
          type: UPDATE_PASSWORD_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: UPDATE_PASSWORD_FAIL,
        payload: error,
      });
    }
  };
};

export const saveUserImg = (file) => {
  return async (dispatch) => {
    dispatch({ type: SAVE_USER_IMAGE });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let sessionid = await AsyncStorage.getItem('sessionid');
    let url = `${baseUrl}/saveUserProfileImagetoS3`;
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
          type: SAVE_USER_IMAGE_SUCCESS,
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
          type: SAVE_USER_IMAGE_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: SAVE_USER_IMAGE_FAIL,
        payload: error,
      });
    }
  };
};

export const getUserDetails = () => {
  return async (dispatch) => {
    dispatch({ type: GET_USER_DETAILS });
    let baseUrl = await AsyncStorage.getItem('baseUrl');

    let url = `${baseUrl}/getUserDetails`;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        dispatch({
          type: GET_USER_DETAILS_SUCCESS,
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
          type: GET_USER_DETAILS_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: GET_USER_DETAILS_FAIL,
        payload: error,
      });
    }
  };
};

export const logoutUser = () => {
  return async (dispatch) => {
    dispatch({ type: LOGOUT_USER });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/logout`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        clearAllReducers(dispatch);
        dispatch({
          type: LOGOUT_USER_SUCCESS,
          payload: aResponse.response,
        });
      } else {
        dispatch({
          type: LOGOUT_USER_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: LOGOUT_USER_FAIL,
        payload: error,
      });
    }
  };
};

export const deleteUser = () => {
  return async (dispatch) => {
    dispatch({ type: DELETE_USER });
    let baseUrl = await AsyncStorage.getItem('baseUrl');
    let url = `${baseUrl}/deleteAccount`;
    try {
      const response = await fetch(url, {
        method: 'DELETE',
        headers: await getApiHeader(),
      });
      let aResponse = await response.json();
      if (response.status === 200) {
        clearAllReducers(dispatch);
        dispatch({
          type: DELETE_USER_SUCCESS,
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
          type: DELETE_USER_FAIL,
          payload: aResponse.message,
        });
      }
    } catch (error) {
      dispatch({
        type: DELETE_USER_FAIL,
        payload: error,
      });
    }
  };
};

export const clearAllReducers = async (dispatch) => {
  dispatch({
    type: RESET_ANSWER_REDUCER,
  });
  dispatch({
    type: RESET_DOC_REDUCER,
  });
  dispatch({
    type: RESET_HOME_REDUCER,
  });
  dispatch({
    type: RESET_MANAGE_ADOPTION_REDUCER,
  });
  dispatch({
    type: RESET_NOTIF_REDUCER,
    payload: true,
  });
  dispatch({
    type: RESET_GET_PET_DETAILS,
  });
  dispatch({
    type: RESET_QS_REDUCER,
  });
  dispatch({
    type: RESET_SAVED_PET_REDUCER,
  });
  dispatch({
    type: RESET_SPECIES_REDUCER,
  });
};
