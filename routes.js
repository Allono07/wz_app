import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import SplashScreen from './src/containers/SplashScreen';

import IntroScreen from './src/containers/Intro';
import OnboardingScreen from './src/containers/Onboarding';

//AuthFlow
import Initial from './src/containers/AuthFlow/initialScreen';
import GetName from './src/containers/AuthFlow/Register/getName';
import GetEmail from './src/containers/AuthFlow/Register/getEmail';
import GetPassword from './src/containers/AuthFlow/Register/getPassword';
import NearlyThere from './src/containers/AuthFlow/Register/nearlyThere';
import Login from './src/containers/AuthFlow/Login';
import ToBeActivated from './src/containers/AuthFlow/Login/toBeActivated';
import ResetPw from './src/containers/AuthFlow/Login/resetPw';
import ResetOnWay from './src/containers/AuthFlow/Login/resetOnWay';

//Profile
import Profile from './src/containers/Profile';
import PreferenceSelection from './src/containers/Profile/preferenceSelection';
import TitleDesc from './src/containers/Profile/titleDesc';
import UpdatePassword from './src/containers/Profile/updatePassword';
import AboutScreen from './src/containers/Profile/about';

//Home
import HomeTab from './src/containers/HomeTab';

//StartAdoption
import StartAdoption from './src/containers/StartAdoption';
import ManageAdoptions from './src/containers/ManageAdoptions';
import ApplicantsList from './src/containers/ManageAdoptions/ApplicantsList';
import EditAdoptionPet from './src/containers/ManageAdoptions/editAdoptionPet';
import InterestsAnswers from './src/containers/InterestsAnswers';
import ConfirmAdoption from './src/containers/InterestsAnswers/confirmAdoption';
import NotifiedScreen from './src/containers/InterestsAnswers/notified';
import FinalApproval from './src/containers/FinalApproval';
import FinalSuccess from './src/containers/FinalApproval/finalSuccess';

//AdoptUp
import AdoptUpSteps from './src/containers/AdoptUp/steps';
import StepsHorizontal from './src/containers/AdoptUp/stepsHorizontal';
import StepsVertical from './src/containers/AdoptUp/stepsVertical';
import StepOne from './src/containers/AdoptUp/stepOne';
import StepTwo from './src/containers/AdoptUp/stepTwo';
import StepStory from './src/containers/AdoptUp/stepStory';
import MultiImg from './src/containers/AdoptUp/multiImgs';
import Preview from './src/containers/AdoptUp/preview';
import AdoptionLoading from './src/containers/AdoptUp/loading';
import PointsToEnsure from './src/containers/AdoptUp/pointsToEnsure';
// import MedicineTimeline from './src/components/AdoptUp/subComponents/StepTwo/MedicineTimeline';

//AdopterPref
import AdopterBasics from './src/containers/AdopterPreference/adopterBasics';
import AdopterHome from './src/containers/AdopterPreference/adopterHome';
import AdopterManagement from './src/containers/AdopterPreference/adopterManagement';

//PetAllDetails
import PetAllDetails from './src/containers/PetAllDetails';

//Answering Screens
import ABasics from './src/containers/PetAllDetails/Answering/aBasics';
import AHome from './src/containers/PetAllDetails/Answering/aHome';
import AManage from './src/containers/PetAllDetails/Answering/aManage';
import APreview from './src/containers/PetAllDetails/Answering/previewAnswers';
import SubmitAnsSuccess from './src/containers/PetAllDetails/Answering/submitAnsSuccess';

//SavedPets
import SavedPets from './src/containers/SavedPets';

//Notifications
import NotifTab from './src/containers/NotifTab';
import Notifications from './src/containers/NotifTab/notifications';
import ChatList from './src/containers/NotifTab/chatList';
import UserChat from './src/containers/NotifTab/userChat';

//Qs
import AdoptionQuestionaire from './src/containers/AdoptionQuestionaire';
import SelectQsPlaceholder from './src/containers/AdoptionQuestionaire/selectQsPlaceholder';

//Documentation
import Documentation from './src/containers/Documentation';
import MedicineTimeline from './src/containers/Documentation/medicineTimeline';
import EventSelection from './src/containers/Documentation/eventSelection';
import MedicalDocs from './src/containers/Documentation/medicalDocs';

//ErrorScreen
import ErrorScreen from './src/containers/Error';

//WebScreen
import WebScreen from './src/containers/WebScreen';
import ServerError from './src/containers/ServerError';

const Stack = createStackNavigator();

function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="SplashScreen"
        options={{ headerShown: false }}
        component={SplashScreen}
      />
      {/* Onboarding */}
      <Stack.Screen
        name="OnboardingScreen"
        options={{ headerShown: false, gestureEnabled: false }}
        component={OnboardingScreen}
      />
      {/* AuthFlow */}
      <Stack.Screen
        name="Initial"
        options={{ headerShown: false, gestureEnabled: false }}
        component={Initial}
      />
      <Stack.Screen
        name="IntroScreen"
        options={{ headerShown: false }}
        component={IntroScreen}
      />
      <Stack.Screen
        name="GetName"
        options={{ headerShown: false }}
        component={GetName}
      />
      <Stack.Screen
        name="GetEmail"
        options={{ headerShown: false }}
        component={GetEmail}
      />
      <Stack.Screen
        name="GetPassword"
        options={{ headerShown: false }}
        component={GetPassword}
      />
      <Stack.Screen
        name="NearlyThere"
        options={{ headerShown: false }}
        component={NearlyThere}
      />
      <Stack.Screen
        name="Login"
        options={{ headerShown: false }}
        component={Login}
      />
      <Stack.Screen
        name="ToBeActivated"
        options={{ headerShown: false }}
        component={ToBeActivated}
      />
      <Stack.Screen
        name="ResetPw"
        options={{ headerShown: false }}
        component={ResetPw}
      />
      <Stack.Screen
        name="ResetOnWay"
        options={{ headerShown: false }}
        component={ResetOnWay}
      />
      {/* StasrtAdoption */}
      <Stack.Screen
        name="StartAdoption"
        options={{ headerShown: false }}
        component={StartAdoption}
      />
      {/* ManageAdoptions */}
      <Stack.Screen
        name="ManageAdoptions"
        options={{ headerShown: false }}
        component={ManageAdoptions}
      />
      <Stack.Screen
        name="ApplicantsList"
        options={{ headerShown: false }}
        component={ApplicantsList}
      />
      <Stack.Screen
        name="EditAdoptionPet"
        options={{ headerShown: false }}
        component={EditAdoptionPet}
      />
      <Stack.Screen
        name="InterestsAnswers"
        options={{ headerShown: false }}
        component={InterestsAnswers}
      />
      <Stack.Screen
        name="ConfirmAdoption"
        options={{ headerShown: false }}
        component={ConfirmAdoption}
      />
      <Stack.Screen
        name="NotifiedScreen"
        options={{ headerShown: false }}
        component={NotifiedScreen}
      />
      <Stack.Screen
        name="FinalApproval"
        options={{ headerShown: false }}
        component={FinalApproval}
      />
      <Stack.Screen
        name="FinalSuccess"
        options={{ headerShown: false }}
        component={FinalSuccess}
      />
      {/* Profile */}
      <Stack.Screen
        name="Profile"
        options={{ headerShown: false, gestureEnabled: false }}
        component={Profile}
      />
      <Stack.Screen
        name="PreferenceSelection"
        options={{ headerShown: false }}
        component={PreferenceSelection}
      />
      <Stack.Screen
        name="TitleDesc"
        options={{ headerShown: false }}
        component={TitleDesc}
      />
      <Stack.Screen
        name="UpdatePassword"
        options={{ headerShown: false }}
        component={UpdatePassword}
      />
      <Stack.Screen
        name="AboutScreen"
        options={{ headerShown: false }}
        component={AboutScreen}
      />
      {/* Home */}
      <Stack.Screen
        name="Home"
        options={{ headerShown: false, animationEnabled: false }}
        component={HomeTab}
      />
      {/* Qs */}
      <Stack.Screen
        name="AdoptionQuestionaire"
        options={{ headerShown: false }}
        component={AdoptionQuestionaire}
      />
      <Stack.Screen
        name="SelectQsPlaceholder"
        options={{ headerShown: false }}
        component={SelectQsPlaceholder}
      />
      {/* AdoptUp */}
      <Stack.Screen
        name="AdoptUpSteps"
        options={{ headerShown: false, animationEnabled: false }}
        component={AdoptUpSteps}
      />
      <Stack.Screen
        name="StepsHorizontal"
        options={{
          headerShown: false,
          // gestureEnabled: false,
          animationEnabled: false,
        }}
        component={StepsHorizontal}
      />
      <Stack.Screen
        name="StepsVertical"
        options={{
          headerShown: false,
          // gestureEnabled: false,
          animationEnabled: false,
        }}
        component={StepsVertical}
      />
      <Stack.Screen
        name="StepOne"
        options={{ headerShown: false, animationEnabled: false }}
        component={StepOne}
      />
      <Stack.Screen
        name="StepTwo"
        options={{ headerShown: false }}
        component={StepTwo}
      />
      <Stack.Screen
        name="MedicalDocs"
        options={{ headerShown: false }}
        component={MedicalDocs}
      />
      <Stack.Screen
        name="MedicineTimeline"
        options={{ headerShown: false }}
        component={MedicineTimeline}
      />
      <Stack.Screen
        name="StepStory"
        options={{ headerShown: false, animationEnabled: false }}
        component={StepStory}
      />
      <Stack.Screen
        name="MultiImg"
        options={{ headerShown: false, animationEnabled: false }}
        component={MultiImg}
      />
      <Stack.Screen
        name="Preview"
        options={{ headerShown: false, animationEnabled: false }}
        component={Preview}
      />
      <Stack.Screen
        name="PointsToEnsure"
        options={{ headerShown: false, animationEnabled: false }}
        component={PointsToEnsure}
      />
      <Stack.Screen
        name="AdoptionLoading"
        options={{ headerShown: false, animationEnabled: false }}
        component={AdoptionLoading}
      />
      {/* AdopterPref */}
      <Stack.Screen
        name="AdopterBasics"
        options={{ headerShown: false, animationEnabled: false }}
        component={AdopterBasics}
      />
      <Stack.Screen
        name="AdopterHome"
        options={{ headerShown: false, animationEnabled: false }}
        component={AdopterHome}
      />
      <Stack.Screen
        name="AdopterManagement"
        options={{ headerShown: false, animationEnabled: false }}
        component={AdopterManagement}
      />
      <Stack.Screen
        name="PetAllDetails"
        options={{ headerShown: false }}
        component={PetAllDetails}
      />
      <Stack.Screen
        name="ABasics"
        options={{ headerShown: false }}
        component={ABasics}
      />
      <Stack.Screen
        name="AHome"
        options={{ headerShown: false }}
        component={AHome}
      />
      <Stack.Screen
        name="AManage"
        options={{ headerShown: false }}
        component={AManage}
      />
      <Stack.Screen
        name="APreview"
        options={{ headerShown: false }}
        component={APreview}
      />
      <Stack.Screen
        name="SubmitAnsSuccess"
        options={{ headerShown: false }}
        component={SubmitAnsSuccess}
      />
      <Stack.Screen
        name="SavedPets"
        options={{ headerShown: false, animationEnabled: false }}
        component={SavedPets}
      />
      <Stack.Screen
        name="NotifTab"
        options={{ headerShown: false }}
        component={NotifTab}
      />
      <Stack.Screen
        name="Notifications"
        options={{ headerShown: false }}
        component={Notifications}
      />
      <Stack.Screen
        name="ChatList"
        options={{ headerShown: false }}
        component={ChatList}
      />
      <Stack.Screen
        name="UserChat"
        options={{ headerShown: false }}
        component={UserChat}
      />
      <Stack.Screen
        name="Documentation"
        options={{ headerShown: false }}
        component={Documentation}
      />
      <Stack.Screen
        name="EventSelection"
        options={{ headerShown: false }}
        component={EventSelection}
      />
      <Stack.Screen
        name="ErrorScreen"
        options={{ headerShown: false }}
        component={ErrorScreen}
      />
      <Stack.Screen
        name="WebScreen"
        options={{ headerShown: false }}
        component={WebScreen}
      />
      <Stack.Screen
        name="ServerError"
        options={{ headerShown: false }}
        component={ServerError}
      />
    </Stack.Navigator>
  );
}

export default AppNavigator;
