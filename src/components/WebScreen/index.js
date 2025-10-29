import React from 'react';
import { WebView } from 'react-native-webview';
import AppHeader from '../common/header';
import { SafeAreaView } from 'react-native-safe-area-context';
import colours from '../../constants/colours';

class WebScreenComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  render() {
    let url = '';
    if (this.props.route?.params?.url) {
      url = this.props.route.params.url;
    }
    return (
      <SafeAreaView
        style={{ flex: 1, backgroundColor: colours.white }}
        edges={['top']}
      >
        <AppHeader navigation={this.props.navigation} />
        <WebView source={{ uri: url }} style={{ flex: 1 }} />
      </SafeAreaView>
    );
  }
}

export default WebScreenComponent;
