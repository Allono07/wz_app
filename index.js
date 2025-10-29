import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

import {
  MD3LightTheme as DefaultTheme,
  Provider as PaperProvider,
} from 'react-native-paper';
import colours from './src/constants/colours';

const theme = {
  ...DefaultTheme,
  roundness: 2,
  version: 3,
  colors: {
    ...DefaultTheme.colors,
    primary: colours.teal,
    secondary: colours.yellow,
    tertiary: '#a1b2c3',
  },
};

export default function Main() {
  console.log('Main component initializing');

  // Add error boundary
  if (__DEV__) {
    const errorHandler = (error, isFatal) => {
      console.log('Global Error:', { error, isFatal });
    };
    ErrorUtils.setGlobalHandler(errorHandler);
  }

  return (
    <PaperProvider theme={theme}>
      <App />
    </PaperProvider>
  );
}

AppRegistry.registerComponent(appName, () => Main);
