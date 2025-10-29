import 'react-native-gesture-handler'; //Keep this as first line
import React from 'react';
import { LogBox, StatusBar, Text } from 'react-native';
import Root from './routes';
import { NavigationContainer } from '@react-navigation/native';
import store from './store';
import { Provider } from 'react-redux';
import fonts from './src/constants/fonts';
import { setNavigatorRef } from './src/Navigation';

Text.defaultProps = {
  style: {
    fontFamily: fonts.PoppinsRegular,
  },
};

class App extends React.Component {
  constructor(props) {
    super(props);
    console.log('App component constructor');
  }

  componentDidMount() {
    console.log('App component mounted');
  }

  render() {
    console.log('App component rendering');
    // Comment this out temporarily to see logs
    // LogBox.ignoreAllLogs(true);
    StatusBar.setBarStyle('dark-content', true);
    return (
      <Provider store={store}>
        <NavigationContainer ref={setNavigatorRef}>
          <Root />
        </NavigationContainer>
      </Provider>
    );
  }
}

export default App;
