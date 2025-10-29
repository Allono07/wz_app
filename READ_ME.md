Whenever you delete node_modules and reinstall, do these changes as well:

node_modules/react-native-select-drop-down/src/SelectDropDown.js

ListEmptyComponent={
<View style={{flex: 1,minHeight: '100%',justifyContent: 'center',alignItems: 'center'}}>
<Text>No options</Text>
</View>
}

node_modules/react-native-select-drop-down/src/components/Input.js/Input

autoFocus={false}
