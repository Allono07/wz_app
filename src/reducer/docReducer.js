import {
  GET_PET_DOC,
  GET_PET_DOC_SUCCESS,
  GET_PET_DOC_FAIL,
  GET_DOC_FILES,
  GET_DOC_FILES_SUCCESS,
  GET_DOC_FILES_FAIL,
  SAVE_MED_PRESC,
  SAVE_MED_PRESC_SUCCESS,
  SAVE_MED_PRESC_FAIL,
  SAVE_MED_PHOT,
  SAVE_MED_PHOT_SUCCESS,
  SAVE_MED_PHOT_FAIL,
  SAVE_MED_XRAY,
  SAVE_MED_XRAY_SUCCESS,
  SAVE_MED_XRAY_FAIL,
  CREATE_MED_DOC,
  CREATE_MED_DOC_SUCCESS,
  CREATE_MED_DOC_FAIL,
  RESET_CREATE_MED_DOC,
  RESET_DOC_REDUCER,
} from '../actions/types';

const initalState = {
  loading: false,
  docDetails: null,
  docErr: null,
  docFiles: null,
  docFilesErr: null,
  saveMedPresc: null,
  saveMedPrescErr: null,
  saveMedPhot: null,
  saveMedPhotErr: null,
  saveMedXray: null,
  saveMedXrayErr: null,
  createRes: null,
  createErr: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_PET_DOC:
      return {
        ...state,
        loading: true,
        docDetails: null,
        docErr: null,
        docFiles: null,
        docFilesErr: null,
      };
    case GET_PET_DOC_SUCCESS:
      return {
        ...state,
        loading: false,
        docDetails: action.payload,
        docErr: null,
      };
    case GET_PET_DOC_FAIL:
      return {
        ...state,
        loading: false,
        docDetails: null,
        docErr: action.payload,
      };

    case GET_DOC_FILES:
      return {
        ...state,
        loading: true,
        docFiles: null,
        docFilesErr: null,
      };
    case GET_DOC_FILES_SUCCESS:
      return {
        ...state,
        loading: false,
        docFiles: action.payload,
        docFilesErr: null,
      };
    case GET_DOC_FILES_FAIL:
      return {
        ...state,
        loading: false,
        docFiles: null,
        docFilesErr: action.payload,
      };

    case SAVE_MED_PRESC:
      return {
        ...state,
        loading: true,
        saveMedPresc: null,
        saveMedPrescErr: null,
      };
    case SAVE_MED_PRESC_SUCCESS:
      return {
        ...state,
        loading: false,
        saveMedPresc: action.payload,
        saveMedPrescsErr: null,
      };
    case SAVE_MED_PRESC_FAIL:
      return {
        ...state,
        loading: false,
        saveMedPresc: null,
        saveMedPrescErr: action.payload,
      };
    case SAVE_MED_PHOT:
      return {
        ...state,
        loading: true,
        saveMedPhot: null,
        saveMedPhotErr: null,
      };
    case SAVE_MED_PHOT_SUCCESS:
      return {
        ...state,
        loading: false,
        saveMedPhot: action.payload,
        saveMedPhotErr: null,
      };
    case SAVE_MED_PHOT_FAIL:
      return {
        ...state,
        loading: false,
        saveMedPhot: null,
        saveMedPhotErr: action.payload,
      };
    case SAVE_MED_XRAY:
      return {
        ...state,
        loading: true,
        saveMedXray: null,
        saveMedXrayErr: null,
      };
    case SAVE_MED_XRAY_SUCCESS:
      return {
        ...state,
        loading: false,
        saveMedXray: action.payload,
        saveMedXrayErr: null,
      };
    case SAVE_MED_XRAY_FAIL:
      return {
        ...state,
        loading: false,
        saveMedXray: null,
        saveMedXrayErr: action.payload,
      };
    case CREATE_MED_DOC:
      return {
        ...state,
        loading: true,
        createRes: null,
        createErr: null,
      };
    case CREATE_MED_DOC_SUCCESS:
      return {
        ...state,
        loading: false,
        createRes: action.payload,
        createErr: null,
      };
    case CREATE_MED_DOC_FAIL:
      return {
        ...state,
        loading: false,
        createRes: null,
        createErr: action.payload,
      };
    case RESET_CREATE_MED_DOC:
      return {
        ...state,
        loading: false,
        createRes: null,
        createErr: null,
        saveMedPresc: null,
        saveMedPrescErr: null,
        saveMedPhot: null,
        saveMedPhotErr: null,
        saveMedXray: null,
        saveMedXrayErr: null,
      };
    case RESET_DOC_REDUCER:
      return { initalState };
    default:
      return state;
  }
};
