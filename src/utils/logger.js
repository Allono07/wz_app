import { Alert } from 'react-native';

class Logger {
    static log(message, data = null) {
        console.log(message, data);

        // For debugging purposes, also show important logs as alerts
        if (__DEV__ && message.includes('LOGIN') || message.includes('ERROR')) {
            const logMessage = data ? `${message}: ${JSON.stringify(data)}` : message;
            // Don't overwhelm with too many alerts, just show key ones
            if (message.includes('Response status') || message.includes('Login failed') || message.includes('Login error caught')) {
                setTimeout(() => {
                    Alert.alert('Debug Log', logMessage);
                }, 100);
            }
        }
    }

    static error(message, error = null) {
        console.error(message, error);

        if (__DEV__) {
            const errorMessage = error ? `${message}: ${JSON.stringify(error)}` : message;
            Alert.alert('Debug Error', errorMessage);
        }
    }

    static warn(message, data = null) {
        console.warn(message, data);
    }
}

export default Logger;