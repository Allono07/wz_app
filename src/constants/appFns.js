import store from '../../store.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { logoutUserReset } from '../Navigation/index.js';

export const getApiHeader = async (reqObj) => {
  let sessionid = await AsyncStorage.getItem('sessionid');
  // Use development session ID if no session exists
  if (!sessionid && __DEV__) {
    sessionid = '60393f3d-ea5c-44ba-b1bb-e506d0d0021e';
  }
  let aHeaders = {
    'Content-Type': 'application/json',
    sessionId: sessionid,
  };
  if (reqObj) {
    aHeaders.body = reqObj;
  }
  return aHeaders;
};

export const invalidSession = async () => {
  let baseUrl = await AsyncStorage.getItem('baseUrl');
  AsyncStorage.clear();
  await AsyncStorage.setItem('baseUrl', baseUrl);
  await AsyncStorage.setItem('isLocationPopUpSeen', 'true');
  logoutUserReset();
};

export const addOrRemove = (array, item) => {
  const exists = array.includes(item);
  if (exists) {
    return array.filter((c) => {
      return c !== item;
    });
  } else {
    let result = array;
    result.push(item);
    return result;
  }
};

export const calculateAge = (age) => {
  let aAge = '';
  if (age > 12) {
    let aYears = Math.floor(age / 12);
    let aMonths = age % 12;
    aAge = `${aYears} Year ${aMonths} Months`;
  } else {
    aAge = `${age} Months`;
  }
  return aAge;
};

export const getEventsFromReducer = () => {
  var newState = store.getState();
  let outArr = [];
  const { speciesReducer } = newState;
  if (
    speciesReducer &&
    speciesReducer.events &&
    speciesReducer.events.medicalEvents
  ) {
    outArr = speciesReducer.events.medicalEvents;
  }
  return outArr;
};

export const getSelectedEventsFromReducer = (arr) => {
  var newState = store.getState();
  let allArr = [];
  let outArr = [];
  const { speciesReducer } = newState;
  if (
    speciesReducer &&
    speciesReducer.events &&
    speciesReducer.events.medicalEvents
  ) {
    allArr = speciesReducer.events.medicalEvents;
  }
  allArr.map((item) => {
    if (arr.includes(item.id)) {
      let aObj = {
        haEventid: item.id,
        eventName: item.medicalDocEvent,
        iconsUrl: item.iconsUrl,
      };
      outArr.push(aObj);
    }
  });
  return outArr;
};

export const getConfigValue = (aKey) => {
  try {
    var newState = store.getState();
    const { splashReducer } = newState;

    // Check if splashReducer and baseConfig exist
    if (!splashReducer || !splashReducer.baseConfig) {
      console.warn(`getConfigValue: baseConfig not found for key ${aKey}`);
      return null;
    }

    if (!Array.isArray(splashReducer.baseConfig)) {
      console.warn(`getConfigValue: baseConfig is not an array for key ${aKey}`);
      return null;
    }

    let obj = splashReducer.baseConfig.find(
      (item) => item && item.keyvalue === `${aKey}`
    );

    // Check if object exists and has imageurl property
    if (!obj || typeof obj.imageurl === 'undefined') {
      console.warn(`getConfigValue: No config or imageurl found for key ${aKey}`);
      return null;
    }

    return obj.imageurl;
  } catch (error) {
    console.error(`Error in getConfigValue for key ${aKey}:`, error);
    return null;
  }
}; export const clearSelectionInArr = (aArr) => {
  aArr.map((item) => {
    (item.selected = null), (item.mandatory = null);
  });
  return aArr;
};

export const isEventRecordPresent = (recordId) => {
  let isPresent = false;
  var newState = store.getState();
  const { speciesReducer } = newState;
  if (speciesReducer.events && speciesReducer.events.medicalDocQuestions) {
    let medicalDocQuestions = speciesReducer.events.medicalDocQuestions;
    isPresent = medicalDocQuestions.find((o) => o.id === recordId);
  }
  return isPresent;
};
