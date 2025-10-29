import { CommonActions } from '@react-navigation/native';

let navigatorRef = null;

export function setNavigatorRef(ref) {
  navigatorRef = ref;
}

export function logoutUserReset() {
  if (navigatorRef) {
    navigatorRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Initial' }],
      })
    );
  }
}

export function goToHome() {
  if (navigatorRef) {
    navigatorRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      })
    );
  }
}
