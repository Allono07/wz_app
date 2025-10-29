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
  RESET_SPECIES_REDUCER,
} from '../actions/types';

const initalState = {
  loading: false,
  species: null,
  subSpecies: null,
  events: null,
  adopterQs: null,
  createPetActionSuccess: null,
  createPetActionErr: null,
  createPetSuccess: null,
  createPetErr: null,
  editPetSuccess: null,
  editPetErr: null,
  petProfileImgSuccess: null,
  petProfileImgErr: null,
  petImagesSuccess: null,
  petImagesErr: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_SPECIES:
      return {
        ...state,
        loading: true,
      };
    case GET_SPECIES_SUCCESS:
      return {
        ...state,
        loading: false,
        species: action.payload,
      };
    case GET_SPECIES_FAIL:
      return {
        ...state,
        loading: false,
        species: null,
      };
    case GET_SUB_SPECIES:
      return {
        ...state,
        loading: true,
      };
    case GET_SUB_SPECIES_SUCCESS:
      return {
        ...state,
        loading: false,
        subSpecies: action.payload,
        // subSpecies: options,
      };
    case GET_SUB_SPECIES_FAIL:
      return {
        ...state,
        loading: false,
        subSpecies: null,
      };
    case GET_EVENTS:
      return {
        ...state,
        loading: true,
      };
    case GET_EVENTS_SUCCESS:
      return {
        ...state,
        loading: false,
        events: action.payload,
      };
    case GET_EVENTS_FAIL:
      return {
        ...state,
        loading: false,
        events: null,
      };
    case CREATE_PET_PROFILE:
      return {
        ...state,
        loading: true,
        createPetActionSuccess: null,
        createPetActionErr: null,
      };
    case CREATE_PET_PROFILE_SUCCESS:
      return {
        ...state,
        loading: false,
        createPetActionSuccess: action.payload,
        createPetActionErr: null,
      };
    case CREATE_PET_PROFILE_FAIL:
      return {
        ...state,
        loading: false,
        createPetActionSuccess: null,
        createPetActionErr: action.payload,
      };
    case CREATE_PET_FOR_ADOPTION:
      return {
        ...state,
        loading: true,
        createPetSuccess: null,
        createPetErr: null,
      };
    case CREATE_PET_FOR_ADOPTION_SUCCESS:
      return {
        ...state,
        loading: false,
        createPetSuccess: action.payload,
        createPetErr: null,
      };
    case CREATE_PET_FOR_ADOPTION_FAIL:
      return {
        ...state,
        loading: false,
        createPetSuccess: null,
        createPetErr: action.payload,
      };
    case EDIT_PET_FOR_ADOPTION:
      return {
        ...state,
        loading: true,
        editPetSuccess: null,
        editPetErr: null,
      };
    case EDIT_PET_FOR_ADOPTION_SUCCESS:
      return {
        ...state,
        loading: false,
        editPetSuccess: action.payload,
        editPetErr: null,
      };
    case EDIT_PET_FOR_ADOPTION_FAIL:
      return {
        ...state,
        loading: false,
        editPetSuccess: null,
        editPetErr: action.payload,
      };
    case SAVE_PET_PROFILE_IMG:
      return {
        ...state,
        loading: true,
        petProfileImgSuccess: null,
        petProfileImgErr: null,
      };
    case SAVE_PET_PROFILE_IMG_SUCCESS:
      return {
        ...state,
        loading: false,
        petProfileImgSuccess: action.payload,
        petProfileImgErr: null,
      };
    case SAVE_PET_PROFILE_IMG_FAIL:
      return {
        ...state,
        loading: false,
        petProfileImgSuccess: null,
        petProfileImgErr: action.payload,
      };
    case SAVE_PET_IMAGES:
      return {
        ...state,
        loading: true,
        petImagesSuccess: null,
        petImagesErr: null,
      };
    case SAVE_PET_IMAGES_SUCCESS:
      return {
        ...state,
        loading: false,
        petImagesSuccess: action.payload,
        petImagesErr: null,
      };
    case SAVE_PET_IMAGES_FAIL:
      return {
        ...state,
        loading: false,
        petImagesSuccess: null,
        petImagesErr: action.payload,
      };
    case RESET_SPECIES_REDUCER:
      return { initalState };
    default:
      return state;
  }
};
