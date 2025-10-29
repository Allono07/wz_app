import {
  LOGIN_USER,
  LOGIN_USER_SUCCESS,
  LOGIN_USER_FAIL,
  REGISTER_USER,
  REGISTER_USER_SUCCESS,
  REGISTER_USER_FAIL,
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
} from '../actions/types';

const initalState = {
  loading: false,
  login: null,
  loginErr: null,
  registerSuccess: null,
  registerErr: null,
  resetPw: null,
  resetPwErr: null,
  updateUser: null,
  updateUserErr: null,
  updatePw: null,
  updatePwErr: null,
  saveImg: null,
  saveImgErr: null,
  userObj: null,
  logout: null,
  logoutErr: null,
  deleteAcc: null,
  deleteErr: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case LOGIN_USER:
      return {
        ...state,
        loading: true,
        login: null,
        loginErr: null,
      };
    case LOGIN_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        login: action.payload,
        loginErr: null,
      };
    case LOGIN_USER_FAIL:
      return {
        ...state,
        loading: false,
        login: null,
        loginErr: action.payload,
      };
    case REGISTER_USER:
      return {
        ...state,
        loading: true,
        registerSuccess: null,
        registerErr: null,
      };
    case REGISTER_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        registerSuccess: action.payload,
        registerErr: null,
      };
    case REGISTER_USER_FAIL:
      return {
        ...state,
        loading: false,
        registerSuccess: null,
        registerErr: action.payload,
      };
    case RESET_PW:
      return {
        ...state,
        loading: true,
        resetPw: null,
        resetPwErr: null,
      };
    case RESET_PW_SUCCESS:
      return {
        ...state,
        loading: false,
        resetPw: action.payload,
        resetPwErr: null,
      };
    case RESET_PW_FAIL:
      return {
        ...state,
        loading: false,
        resetPw: null,
        resetPwErr: action.payload,
      };
    case UPDATE_USER:
      return {
        ...state,
        loading: true,
        updateUser: null,
        updateUserErr: null,
      };
    case UPDATE_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        updateUser: action.payload,
        updateUserErr: null,
      };
    case UPDATE_USER_FAIL:
      return {
        ...state,
        loading: false,
        updateUser: null,
        updateUserErr: action.payload,
      };
    case UPDATE_PASSWORD:
      return {
        ...state,
        loading: true,
        updatePw: null,
        updatePwErr: null,
      };
    case UPDATE_PASSWORD_SUCCESS:
      return {
        ...state,
        loading: false,
        updatePw: action.payload,
        updatePwErr: null,
      };
    case UPDATE_PASSWORD_FAIL:
      return {
        ...state,
        loading: false,
        updatePw: null,
        updatePwErr: action.payload,
      };
    case SAVE_USER_IMAGE:
      return {
        ...state,
        loading: true,
        saveImg: null,
        saveImgErr: null,
      };
    case SAVE_USER_IMAGE_SUCCESS:
      return {
        ...state,
        loading: false,
        saveImg: action.payload,
        saveImgErr: null,
      };
    case SAVE_USER_IMAGE_FAIL:
      return {
        ...state,
        loading: false,
        saveImg: null,
        saveImgErr: action.payload,
      };
    case GET_USER_DETAILS:
      return {
        ...state,
        loading: true,
        userObj: null,
      };
    case GET_USER_DETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        userObj: action.payload,
      };
    case GET_USER_DETAILS_FAIL:
      return {
        ...state,
        loading: false,
        userObj: null,
      };
    case LOGOUT_USER:
      return {
        ...state,
        loading: true,
        logout: null,
        logoutErr: null,
      };
    case LOGOUT_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        logout: action.payload,
        logoutErr: null,
        userObj: null,
      };
    case LOGOUT_USER_FAIL:
      return {
        ...state,
        loading: false,
        logout: null,
        logoutErr: action.payload,
      };
    case DELETE_USER:
      return {
        ...state,
        loading: true,
        deleteAcc: null,
        deleteErr: null,
      };
    case DELETE_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        deleteAcc: action.payload,
        deleteErr: null,
        userObj: null,
      };
    case DELETE_USER_FAIL:
      return {
        ...state,
        loading: false,
        deleteAcc: null,
        deleteErr: action.payload,
      };
    default:
      return state;
  }
};
