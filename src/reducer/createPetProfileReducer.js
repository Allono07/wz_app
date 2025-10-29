import {
  CPP_SELECTED_PET_ID,
  CPP_SELECTED_PET_ADOPTION_ID,
  CPP_NAME,
  CPP_IMG,
  CPP_SPECIES,
  CPP_SUB_SPECIES,
  CPP_SUB_SPECIES_ID,
  CPP_DOB,
  CPP_AGE,
  CPP_GENDER,
  CPP_HEALTH_CONDITIONS,
  CPP_SPECIAL_CARE,
  CPP_SET_IS_VACCINATION,
  CPP_SET_IS_DEWORMED,
  CPP_SET_IS_NEUTERED,
  CPP_MEDICAL_DATA,
  CPP_STORY,
  CPP_FILTERED_IMG,
  ADOPTER_BASICS_Q,
  ADOPTER_HOME_Q,
  ADOPTER_MANAGE_Q,
  SKIP_STORY_STEP,
  SKIP_QS_STEP,
  SKIP_PET_PHOTOS,
  RESET_CPP,
  CPP_RAW_IMG,
} from '../actions/types';
import { clearSelectionInArr } from '../constants/appFns';

const initalState = {
  //step one
  petId: null,
  petAdoptionId: null,
  petName: '',
  img: null,
  species: null,
  subSpecies: null,
  subSpeciesId: null,
  dob: null,
  age: null,
  gender: null,
  healthConditions: null,
  specialCare: null,
  //step two
  isVaccination: null,
  isDewormed: null,
  isNeutered: null,
  medicalData: {},
  //step three
  isStorySkipped: false,
  story: null,
  //step four
  arrImgs: [],
  arrRawImgs: [],
  isPhotosSkipped: false,
  //step five
  isQsSkipped: false,
  arrBasicsQ: [],
  arrHomeQ: [],
  arrManageQ: [],
};

export default (state = initalState, action) => {
  switch (action.type) {
    case CPP_SELECTED_PET_ID:
      return {
        ...state,
        petId: action.payload,
      };
    case CPP_SELECTED_PET_ADOPTION_ID:
      return {
        ...state,
        petAdoptionId: action.payload,
      };
    case CPP_NAME:
      return {
        ...state,
        petName: action.payload,
      };
    case CPP_IMG:
      return {
        ...state,
        img: action.payload,
      };
    case CPP_SPECIES:
      return {
        ...state,
        species: action.payload,
      };
    case CPP_SUB_SPECIES:
      return {
        ...state,
        subSpecies: action.payload,
      };
    case CPP_SUB_SPECIES_ID:
      return {
        ...state,
        subSpeciesId: action.payload,
      };
    case CPP_DOB:
      return {
        ...state,
        dob: action.payload,
      };
    case CPP_AGE:
      return {
        ...state,
        age: action.payload,
      };
    case CPP_GENDER:
      return {
        ...state,
        gender: action.payload,
      };
    case CPP_HEALTH_CONDITIONS:
      return {
        ...state,
        healthConditions: action.payload,
      };
    case CPP_SPECIAL_CARE:
      return {
        ...state,
        specialCare: action.payload,
      };
    case CPP_SET_IS_VACCINATION:
      return {
        ...state,
        isVaccination: action.payload,
      };
    case CPP_SET_IS_DEWORMED:
      return {
        ...state,
        isDewormed: action.payload,
      };
    case CPP_SET_IS_NEUTERED:
      return {
        ...state,
        isNeutered: action.payload,
      };
    case CPP_MEDICAL_DATA:
      return {
        ...state,
        medicalData: action.payload,
      };
    case CPP_STORY:
      return {
        ...state,
        story: action.payload,
      };
    case CPP_FILTERED_IMG:
      return {
        ...state,
        arrImgs: action.payload,
      };
    case CPP_RAW_IMG:
      return {
        ...state,
        arrRawImgs: action.payload,
      };
    case ADOPTER_BASICS_Q:
      return {
        ...state,
        arrBasicsQ: action.payload,
      };
    case ADOPTER_HOME_Q:
      return {
        ...state,
        arrHomeQ: action.payload,
      };
    case ADOPTER_MANAGE_Q:
      return {
        ...state,
        arrManageQ: action.payload,
      };
    case SKIP_STORY_STEP:
      return {
        ...state,
        isStorySkipped: true,
      };
    case SKIP_PET_PHOTOS:
      return {
        ...state,
        isPhotosSkipped: true,
      };
    case SKIP_QS_STEP:
      return {
        ...state,
        isQsSkipped: true,
        arrBasicsQ: clearSelectionInArr(state.arrBasicsQ),
        arrHomeQ: clearSelectionInArr(state.arrHomeQ),
        arrManageQ: clearSelectionInArr(state.arrManageQ),
      };
    case RESET_CPP:
      return {
        ...initalState,
      };
    default:
      return state;
  }
};
