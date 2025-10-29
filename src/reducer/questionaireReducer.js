import {
  GET_ADOPTER_QS,
  GET_ADOPTER_QS_SUCCESS,
  GET_ADOPTER_QS_FAIL,
  SAVE_ADOPTER_QS,
  SAVE_ADOPTER_QS_SUCCESS,
  SAVE_ADOPTER_QS_FAIL,
  RESET_QS_REDUCER
} from '../actions/types';

const initalState = {
  loading: false,
  adopterQs: null,
  saveQs: null,
  saveQsErr: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_ADOPTER_QS:
      return {
        ...state,
        loading: true,
      };
    case GET_ADOPTER_QS_SUCCESS:
      return {
        ...state,
        loading: false,
        adopterQs: action.payload,
      };
    case GET_ADOPTER_QS_FAIL:
      return {
        ...state,
        loading: false,
        adopterQs: null,
      };
    case SAVE_ADOPTER_QS:
      return {
        ...state,
        loading: true,
        saveQs: null,
        saveQsErr: null,
      };
    case SAVE_ADOPTER_QS_SUCCESS:
      return {
        ...state,
        loading: false,
        saveQs: action.payload,
        saveQsErr: null,
      };
    case SAVE_ADOPTER_QS_FAIL:
      return {
        ...state,
        loading: false,
        saveQs: null,
        saveQsErr: action.payload,
      };
    case RESET_QS_REDUCER:
      return { initalState };
    default:
      return state;
  }
};
