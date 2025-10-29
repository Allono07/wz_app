import {
  GET_PET_QS,
  GET_PET_QS_SUCCESS,
  GET_PET_QS_FAIL,
  ANSWER_PET_QS,
  ANSWER_PET_QS_SUCCESS,
  ANSWER_PET_QS_FAIL,
  ENTERED_ANSWERS,
  CLEAR_ENTERED_ANSWERS,
  RESET_ANSWER_REDUCER,
} from '../actions/types';

const initalState = {
  loading: false,
  qsList: null,
  qsListErr: null,
  saveAnswers: null,
  saveAnswersErr: null,
  enteredAnswers: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_PET_QS:
      return {
        ...state,
        loading: true,
        qsList: null,
        qsListErr: null,
      };
    case GET_PET_QS_SUCCESS:
      return {
        ...state,
        loading: false,
        qsList: action.payload,
        qsListErr: null,
      };
    case GET_PET_QS_FAIL:
      return {
        ...state,
        loading: false,
        qsList: null,
        qsListErr: action.payload,
      };
    case ANSWER_PET_QS:
      return {
        ...state,
        loading: true,
        saveAnswers: null,
        saveAnswersErr: null,
      };
    case ANSWER_PET_QS_SUCCESS:
      return {
        ...state,
        loading: false,
        saveAnswers: action.payload,
        saveAnswersErr: null,
      };
    case ANSWER_PET_QS_FAIL:
      return {
        ...state,
        loading: false,
        saveAnswers: null,
        saveAnswersErr: action.payload,
      };
    case ENTERED_ANSWERS:
      return {
        ...state,
        enteredAnswers: action.payload,
      };
    case CLEAR_ENTERED_ANSWERS:
      return {
        ...state,
        enteredAnswers: null,
      };
    case RESET_ANSWER_REDUCER:
      return { initalState };
    default:
      return state;
  }
};
