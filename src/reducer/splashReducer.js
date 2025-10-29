import {
  GET_BASE_CONFIG,
  GET_BASE_CONFIG_SUCCESS,
  GET_BASE_CONFIG_FAIL,
} from '../actions/types';

const initalState = {
  loading: false,
  baseConfig: null,
  baseConfigErr: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_BASE_CONFIG:
      return {
        ...state,
        loading: true,
        baseConfig: null,
        baseConfigErr: null,
      };
    case GET_BASE_CONFIG_SUCCESS:
      return {
        ...state,
        loading: false,
        baseConfig: action.payload,
        baseConfigErr: null,
      };
    case GET_BASE_CONFIG_FAIL:
      return {
        ...state,
        loading: false,
        baseConfig: null,
        baseConfigErr: action.payload,
      };
    default:
      return state;
  }
};
