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
  CPP_STORY,
  CPP_FILTERED_IMG,
  CPP_RAW_IMG,
  ADOPTER_BASICS_Q,
  ADOPTER_HOME_Q,
  ADOPTER_MANAGE_Q,
  SKIP_STORY_STEP,
  SKIP_PET_PHOTOS,
  SKIP_QS_STEP,
  RESET_CPP,
} from './types';

export const setPetId = (petId) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_SELECTED_PET_ID,
      payload: petId,
    });
  };
};

export const setPetAdoptionId = (petAdoptionId) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_SELECTED_PET_ADOPTION_ID,
      payload: petAdoptionId,
    });
  };
};

export const setPetName = (petName) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_NAME,
      payload: petName,
    });
  };
};

export const setImg = (imgPath) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_IMG,
      payload: imgPath,
    });
  };
};

export const setSpecies = (species, subSpecies = null) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_SPECIES,
      payload: species,
    });
    if (!subSpecies) {
      dispatch({
        type: CPP_SUB_SPECIES,
        payload: null,
      });
    }
  };
};

export const setSubSpecies = (subSpecies) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_SUB_SPECIES,
      payload: subSpecies,
    });
  };
};

export const setSubSpeciesId = (subSpeciesId) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_SUB_SPECIES_ID,
      payload: subSpeciesId,
    });
  };
};

export const setDob = (dob) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_DOB,
      payload: dob,
    });
  };
};

export const setAge = (age) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_AGE,
      payload: age,
    });
  };
};

export const setGender = (gender) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_GENDER,
      payload: gender,
    });
  };
};

export const setIsVaccination = (bool) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_SET_IS_VACCINATION,
      payload: bool,
    });
  };
};

export const setIsDewormed = (bool) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_SET_IS_DEWORMED,
      payload: bool,
    });
  };
};

export const setIsNeutered = (bool) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_SET_IS_NEUTERED,
      payload: bool,
    });
  };
};

export const setHealthConditions = (txt) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_HEALTH_CONDITIONS,
      payload: txt,
    });
  };
};

export const setSpecialCare = (txt) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_SPECIAL_CARE,
      payload: txt,
    });
  };
};

export const setStory = (txt) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_STORY,
      payload: txt,
    });
  };
};

export const setFilterImages = (arrImgs) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_FILTERED_IMG,
      payload: arrImgs,
    });
  };
};

export const setRawImages = (arrImgs) => {
  return async (dispatch) => {
    dispatch({
      type: CPP_RAW_IMG,
      payload: arrImgs,
    });
  };
};

export const setAdopterBasicsQ = (arrQs) => {
  return async (dispatch) => {
    dispatch({
      type: ADOPTER_BASICS_Q,
      payload: arrQs,
    });
  };
};

export const setAdopterHomeQ = (arrQs) => {
  return async (dispatch) => {
    dispatch({
      type: ADOPTER_HOME_Q,
      payload: arrQs,
    });
  };
};

export const setAdopterManaegQ = (arrQs) => {
  return async (dispatch) => {
    dispatch({
      type: ADOPTER_MANAGE_Q,
      payload: arrQs,
    });
  };
};

export const skipStoryStep = () => {
  return async (dispatch) => {
    dispatch({
      type: SKIP_STORY_STEP,
      payload: true,
    });
  };
};

export const skipPetPhotos = () => {
  return async (dispatch) => {
    dispatch({
      type: SKIP_PET_PHOTOS,
      payload: true,
    });
  };
};

export const skipQsStep = () => {
  return async (dispatch) => {
    dispatch({
      type: SKIP_QS_STEP,
      payload: true,
    });
  };
};

export const resetCreatePetProfileData = () => {
  return async (dispatch) => {
    dispatch({
      type: RESET_CPP,
      payload: true,
    });
  };
};
