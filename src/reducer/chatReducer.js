import {
  GET_CHAT_LIST,
  GET_CHAT_LIST_SUCCESS,
  GET_CHAT_LIST_FAIL,
  GET_USER_CHAT,
  GET_USER_CHAT_SUCCESS,
  GET_USER_CHAT_FAIL,
  SEND_MSG,
  SEND_MSG_SUCCESS,
  SEND_MSG_FAIL,
  BLOCK_CHAT,
  BLOCK_CHAT_SUCCESS,
  BLOCK_CHAT_FAIL,
  RESET_USER_CHAT,
  RESET_CHAT_REDUCER,
} from '../actions/types';

const initalState = {
  loading: false,
  chatList: null,
  chatListErr: null,
  userChat: null,
  userChatErr: null,
  sendMsg: null,
  sendMsgErr: null,
  blockChat: null,
  blockChatErr: null,
};

export default (state = initalState, action) => {
  switch (action.type) {
    case GET_CHAT_LIST:
      return {
        ...state,
        loading: true,
        chatList: null,
        chatListErr: null,
      };
    case GET_CHAT_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        chatList: action.payload,
        chatListErr: null,
      };
    case GET_CHAT_LIST_FAIL:
      return {
        ...state,
        loading: false,
        chatList: null,
        chatListErr: action.payload,
      };
    case GET_USER_CHAT:
      return {
        ...state,
        loading: true,
        userChat: null,
        userChatErr: null,
      };
    case GET_USER_CHAT_SUCCESS:
      return {
        ...state,
        loading: false,
        userChat: action.payload,
        userChatErr: null,
      };
    case GET_USER_CHAT_FAIL:
      return {
        ...state,
        loading: false,
        userChat: null,
        userChatErr: action.payload,
      };
    case RESET_USER_CHAT:
      return {
        ...state,
        loading: false,
        userChat: null,
        userChatErr: action.payload,
      };
    case SEND_MSG:
      return {
        ...state,
        loading: true,
        sendMsg: null,
        sendMsgErr: null,
      };
    case SEND_MSG_SUCCESS:
      return {
        ...state,
        loading: false,
        sendMsg: action.payload,
        sendMsgErr: null,
      };
    case SEND_MSG_FAIL:
      return {
        ...state,
        loading: false,
        sendMsg: null,
        sendMsgErr: action.payload,
      };
    case BLOCK_CHAT:
      return {
        ...state,
        loading: true,
        blockChat: null,
        blockChatErr: null,
      };
    case BLOCK_CHAT_SUCCESS:
      return {
        ...state,
        loading: false,
        blockChat: action.payload,
        blockChatErr: null,
      };
    case BLOCK_CHAT_FAIL:
      return {
        ...state,
        loading: false,
        blockChat: null,
        blockChatErr: action.payload,
      };
    case RESET_CHAT_REDUCER:
      return { initalState };
    default:
      return state;
  }
};
