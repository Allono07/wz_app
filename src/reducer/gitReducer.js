import {
  GET_BASE_URL,
  GET_BASE_URL_SUCCESS,
  GET_BASE_URL_FAIL,
} from '../actions/types';

const initalState = {
  loading: false,
  gitResponse: null,
  gitErr: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_BASE_URL:
      return {
        ...state,
        loading: true,
      };
    case GET_BASE_URL_SUCCESS:
      return {
        ...state,
        loading: false,
        gitResponse: action.payload,
        gitErr: null,
      };
    case GET_BASE_URL_FAIL:
      return {
        ...state,
        loading: false,
        gitResponse: null,
        gitErr: action.payload,
      };
    default:
      return state;
  }
};
