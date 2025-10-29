import {
  GET_PET_DETAILS,
  GET_PET_DETAILS_SUCCESS,
  GET_PET_DETAILS_FAIL,
  RESET_GET_PET_DETAILS,
} from '../actions/types';

const initalState = {
  loading: false,
  petDetails: null,
  petDetailsErr: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_PET_DETAILS:
      return {
        ...state,
        loading: true,
        petDetails: null,
        petDetailsErr: null,
      };
    case GET_PET_DETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        petDetails: action.payload,
        petDetailsErr: null,
      };
    case GET_PET_DETAILS_FAIL:
      return {
        ...state,
        loading: false,
        petDetails: null,
        petDetailsErr: action.payload,
      };
    case RESET_GET_PET_DETAILS:
      return {
        ...state,
        loading: false,
        petDetails: null,
        petDetailsErr: null,
      };
    default:
      return state;
  }
};
