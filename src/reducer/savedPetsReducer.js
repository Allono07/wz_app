import {
  GET_SAVED_PETS,
  GET_SAVED_PETS_SUCCESS,
  GET_SAVED_PETS_FAIL,
  DELETE_PET,
  DELETE_PET_SUCCESS,
  DELETE_PET_FAIL,
  RESET_SAVED_PET_REDUCER,
} from '../actions/types';

const initalState = {
  loading: false,
  countofPets: null,
  savedPets: null,
  savedPetsErr: null,
  deleteSuccess: null,
  deleteErr: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_SAVED_PETS:
      return {
        ...state,
        loading: true,
        savedPets: action.isMore ? state.savedPets : [],
      };
    case GET_SAVED_PETS_SUCCESS:
      // let aArr = action.isMore
      //   ? state.savedPets.concat(action.payload.petProfiles)
      //   : action.payload.petProfiles;
      let aArr = action.payload.petProfiles;
      if (action.isMore) {
        let ids = new Set(state.savedPets.map((item) => item.petid));
        let merged = [
          ...state.savedPets,
          ...action.payload.petProfiles.filter((item) => !ids.has(item.petid)),
        ];
        aArr = merged;
      }

      return {
        ...state,
        loading: false,
        countofPets: action.payload.countofPets,
        savedPets: aArr,
        savedPetsErr: null,
      };
    case GET_SAVED_PETS_FAIL:
      return {
        ...state,
        loading: false,
        countofPets: null,
        savedPets: null,
        savedPetsErr: action.payload,
      };
    case DELETE_PET:
      return {
        ...state,
        loading: true,
        deleteSuccess: null,
        deleteErr: null,
      };
    case DELETE_PET_SUCCESS:
      return {
        ...state,
        loading: false,
        deleteSuccess: action.payload,
        deleteErr: null,
        savedPets: [],
      };
    case DELETE_PET_FAIL:
      return {
        ...state,
        loading: false,
        deleteSuccess: null,
        deleteErr: action.payload,
      };
    case RESET_SAVED_PET_REDUCER:
      return { initalState };
    default:
      return state;
  }
};
