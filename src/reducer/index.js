import { combineReducers } from 'redux';
import gitReducer from './gitReducer';
import splashReducer from './splashReducer';
import userReducer from './userReducer';
import homeReducer from './homeReducer';
import speciesReducer from './speciesReducer';
import cppReducer from './createPetProfileReducer';
import savedPetsReducer from './savedPetsReducer';
import manageAdoptionsReducer from './manageAdoptionsReducer';
import chatReducer from './chatReducer';
import notificationReducer from './notificationReducer';
import petActionsReducer from './petActionsReducer';
import questionaireReducer from './questionaireReducer';
import answeringReducer from './answeringReducer';
import docReducer from './docReducer';

const rootReducer = combineReducers({
  gitReducer,
  splashReducer,
  userReducer,
  homeReducer,
  speciesReducer,
  cppReducer,
  savedPetsReducer,
  manageAdoptionsReducer,
  chatReducer,
  notificationReducer,
  petActionsReducer,
  questionaireReducer,
  answeringReducer,
  docReducer,
});

export default rootReducer;
