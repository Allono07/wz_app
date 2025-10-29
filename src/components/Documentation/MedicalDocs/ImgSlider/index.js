import React from 'react';
import { Dimensions, Alert } from 'react-native';
import { FlatListSlider } from 'react-native-flatlist-slider';
import ImgItem from './item';

const screenWidth = Dimensions.get('screen').width;

const ImgSlider = (props) => {
  const { arrImgs, onDeleteImg } = props;
  return (
    <FlatListSlider
      data={arrImgs}
      image
      width={screenWidth - 40}
      height={400}
      separatorWidth={20}
      timer={5000}
      onPress={(item) => Alert.alert('', JSON.stringify(item))}
      indicatorActiveWidth={10}
      autoscroll={false}
      indicator={false}
      loop={false}
      component={
        <ImgItem
          length={arrImgs.length}
          onDeleteImg={(index) => {
            onDeleteImg(index);
          }}
        />
      }
    />
  );
};

export default ImgSlider;
