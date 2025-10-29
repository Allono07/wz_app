import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colours from '../../../constants/colours';
import styles from './styles';
import AddBtn from './addBtn';
import ActionSheet from 'react-native-actionsheet';
import { openPicker } from '@baronha/react-native-multiple-image-picker';
import ImgSlider from './ImgSlider';

class PrescriptionMedical extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      arrImgs: props.arrImgs ? props.arrImgs : [],
      selectedResponse: [],
    };
    this.ActionSheet = null;
  }

  onPicker = async () => {
    try {
      const response = await openPicker({
        selectedAssets: this.state.selectedResponse,
        maxSelectedAssets: 3,
        isExportThumbnail: true,
        usedCameraButton: true,
        isCrop: true,
        isCropCircle: true,
        selectedColor: colours.teal,
        mediaType: 'image',
        isPreview: false,
      });
      let arrImgs = [];
      response.map((aItem) => {
        arrImgs.push(aItem.path);
      });
      this.setState({ arrImgs: [], selectedResponse: response }, () => {
        this.setState({ arrImgs }, () => {
          this.props.onAddPrescriptionImages(arrImgs);
        });
      });
    } catch (e) {
      console.log(e.code, e.message);
    }
  };

  onDeleteImg = (index) => {
    let { arrImgs, selectedResponse } = this.state;
    arrImgs.splice(index, 1);
    selectedResponse.splice(index, 1);
    this.setState({ arrImgs, selectedResponse }, () => {
      this.props.onAddPrescriptionImages(arrImgs);
    });
  };

  renderTitle() {
    return (
      <View style={style.titleView}>
        <Text style={styles.txtHeading}>Prescriptions</Text>
        <AddBtn onPress={() => this.ActionSheet.show()} />
      </View>
    );
  }

  render() {
    const { arrImgs } = this.state;
    return (
      <>
        {this.renderTitle()}
        {arrImgs.length > 0 ? (
          <ImgSlider
            arrImgs={arrImgs}
            onDeleteImg={(index) => this.onDeleteImg(index)}
          />
        ) : null}
        <ActionSheet
          ref={(o) => (this.ActionSheet = o)}
          title={'Please select an option'}
          options={['Camera', 'Photo Library', 'Cancel']}
          cancelButtonIndex={2}
          destructiveButtonIndex={2}
          onPress={(index) => {
            if (index !== 2) {
              this.onPicker();
            }
          }}
        />
      </>
    );
  }
}

const style = StyleSheet.create({
  titleView: {
    marginTop: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default PrescriptionMedical;
