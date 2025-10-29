import {
  GET_HOME_PETS_LIST,
  GET_HOME_PETS_LIST_SUCCESS,
  GET_HOME_PETS_LIST_FAIL,
  RESET_HOME_REDUCER,
} from '../actions/types';

const initalState = {
  loading: false,
  countofPets: null,
  allPets: null,
  allPetsErr: null,
  useradoptionflag: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_HOME_PETS_LIST:
      return {
        ...state,
        loading: true,
        allPets: action.isMore ? state.allPets : [],
        useradoptionflag: null,
      };
    case GET_HOME_PETS_LIST_SUCCESS:
      let aArr = action.payload.petProfiles;
      if (action.isMore) {
        let ids = new Set(state.allPets.map((item) => item.petid));
        let merged = [
          ...state.allPets,
          ...action.payload.petProfiles.filter((item) => !ids.has(item.petid)),
        ];
        aArr = merged;
      }
      return {
        ...state,
        loading: false,
        countofPets: action.payload.countofPets,
        allPets: aArr,
        useradoptionflag: action.payload.useradoptionflag,
        allPetsErr: null,
      };
    case GET_HOME_PETS_LIST_FAIL:
      return {
        ...state,
        loading: false,
        countofPets: null,
        allPets: null,
        allPetsErr: action.payload,
        useradoptionflag: null,
      };
    case RESET_HOME_REDUCER:
      return { initalState };
    default:
      return state;
  }
};
