import {
  GET_ADOPTION_LIST,
  GET_ADOPTION_LIST_SUCCESS,
  GET_ADOPTION_LIST_FAIL,
  GET_MY_REQ_LIST,
  GET_MY_REQ_LIST_SUCCESS,
  GET_MY_REQ_LIST_FAIL,
  GET_APPLICANTS_LIST,
  GET_APPLICANTS_LIST_SUCCESS,
  GET_APPLICANTS_LIST_FAIL,
  GET_INTERESTS_ANSWERS,
  GET_INTERESTS_ANSWERS_SUCCESS,
  GET_INTERESTS_ANSWERS_FAIL,
  RESPOND_TO_INTEREST,
  RESPOND_TO_INTEREST_SUCCESS,
  RESPOND_TO_INTEREST_FAIL,
  DO_FINAL_APPROVAL,
  DO_FINAL_APPROVAL_SUCCESS,
  DO_FINAL_APPROVAL_FAIL,
  REMOVE_FROM_ADOPTION,
  REMOVE_FROM_ADOPTION_SUCCESS,
  REMOVE_FROM_ADOPTION_FAIL,
  RESET_MANAGE_ADOPTION_REDUCER
} from '../actions/types';

const initalState = {
  loading: false,
  adoptionList: null,
  adoptionListErr: null,
  applicantsList: null,
  applicantsListErr: null,
  petImgUrl: null,
  myReqList: null,
  myReqListErr: null,
  adoptionStatus: null,
  interestsAnswers: null,
  interestsAnswersErr: null,
  respondToInterest: null,
  respondToInterestErr: null,
  finalApprResponse: null,
  finalApprErr: null,
  removeItem: null,
  removeItemErr: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_ADOPTION_LIST:
      return {
        ...state,
        loading: true,
        adoptionList: null,
        adoptionListErr: null,
      };
    case GET_ADOPTION_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        adoptionList: action.payload,
        adoptionListErr: null,
      };
    case GET_ADOPTION_LIST_FAIL:
      return {
        ...state,
        loading: false,
        adoptionList: null,
        adoptionListErr: action.payload,
      };
    case GET_APPLICANTS_LIST:
      return {
        ...state,
        loading: true,
        applicantsList: null,
        petImgUrl: null,
        applicantsListErr: null,
      };
    case GET_APPLICANTS_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        applicantsList: action.payload.adoptioninterestdetails,
        petImgUrl: action.payload.petimageurl,
        applicantsListErr: null,
      };
    case GET_APPLICANTS_LIST_FAIL:
      return {
        ...state,
        loading: false,
        applicantsList: null,
        petImgUrl: null,
        adoptionListErr: action.payload,
      };
    case GET_MY_REQ_LIST:
      return {
        ...state,
        loading: true,
        myReqList: null,
        myReqListErr: null,
      };
    case GET_MY_REQ_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        myReqList: action.payload,
        myReqListErr: null,
      };
    case GET_MY_REQ_LIST_FAIL:
      return {
        ...state,
        loading: false,
        myReqList: null,
        myReqListErr: action.payload,
      };
    case GET_INTERESTS_ANSWERS:
      return {
        ...state,
        loading: true,
        adoptionStatus: null,
        interestsAnswers: null,
        interestsAnswersErr: null,
      };
    case GET_INTERESTS_ANSWERS_SUCCESS:
      return {
        ...state,
        loading: false,
        adoptionStatus: action.payload.adoptionStatus,
        interestsAnswers: action.payload.adoptionInterestAnswers,
        interestsAnswersErr: null,
      };
    case GET_INTERESTS_ANSWERS_FAIL:
      return {
        ...state,
        loading: false,
        adoptionStatus: null,
        interestsAnswers: null,
        interestsAnswersErr: action.payload,
      };
    case RESPOND_TO_INTEREST:
      return {
        ...state,
        loading: true,
        respondToInterest: null,
        respondToInterestErr: null,
      };
    case RESPOND_TO_INTEREST_SUCCESS:
      return {
        ...state,
        loading: false,
        respondToInterest: action.payload,
        respondToInterestErr: null,
      };
    case RESPOND_TO_INTEREST_FAIL:
      return {
        ...state,
        loading: false,
        respondToInterest: null,
        respondToInterestErr: action.payload,
      };
    case DO_FINAL_APPROVAL:
      return {
        ...state,
        loading: true,
        finalApprResponse: null,
        finalApprErr: null,
      };
    case DO_FINAL_APPROVAL_SUCCESS:
      return {
        ...state,
        loading: false,
        finalApprResponse: action.payload,
        finalApprErr: null,
      };
    case DO_FINAL_APPROVAL_FAIL:
      return {
        ...state,
        loading: false,
        finalApprResponse: null,
        finalApprErr: action.payload,
      };
    case REMOVE_FROM_ADOPTION:
      return {
        ...state,
        loading: true,
        removeItem: null,
        removeItemErr: null,
      };
    case REMOVE_FROM_ADOPTION_SUCCESS:
      return {
        ...state,
        loading: false,
        removeItem: action.payload,
        removeItemErr: null,
      };
    case REMOVE_FROM_ADOPTION_FAIL:
      return {
        ...state,
        loading: false,
        removeItem: null,
        removeItemErr: action.payload,
      };
    case RESET_MANAGE_ADOPTION_REDUCER:
      return { initalState };
    default:
      return state;
  }
};
