import React from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';
import colours from '../../constants/colours';
import { openPicker } from '@baronha/react-native-multiple-image-picker';
import ArrowBtn from '../common/arrowBtn';
import { connect } from 'react-redux';
import {
  setFilterImages,
  setRawImages,
  skipPetPhotos,
} from '../../actions/createPetProfile';
import {
  MoonCompat,
  AdenCompat,
  BrannanCompat,
  BrooklynCompat,
  ClarendonCompat,
  EarlybirdCompat,
  GinghamCompat,
  HudsonCompat,
  InkwellCompat,
  KelvinCompat,
  LarkCompat,
  LofiCompat,
  MavenCompat,
  MayfairCompat,
  NashvilleCompat,
  PerpetuaCompat,
  ReyesCompat,
  RiseCompat,
  SlumberCompat,
  StinsonCompat,
  ToasterCompat,
  ValenciaCompat,
  WaldenCompat,
  WillowCompat,
  Xpro2Compat,
} from 'react-native-image-filter-kit';
import AdoptionHeader from './subComponents/header';
import RoundedBtn from '../common/roundedBtn';
import EventEmitter from 'react-native-eventemitter';
import { SafeAreaView } from 'react-native-safe-area-context';
import { check, PERMISSIONS, RESULTS } from 'react-native-permissions';

const FILTERS = [
  {
    title: 'Normal',
    filterComponent: AdenCompat,
  },
  {
    title: 'Maven',
    filterComponent: MavenCompat,
  },
  {
    title: 'Mayfair',
    filterComponent: MayfairCompat,
  },
  {
    title: 'Moon',
    filterComponent: MoonCompat,
  },
  {
    title: 'Nashville',
    filterComponent: NashvilleCompat,
  },
  {
    title: 'Perpetua',
    filterComponent: PerpetuaCompat,
  },
  {
    title: 'Reyes',
    filterComponent: ReyesCompat,
  },
  {
    title: 'Rise',
    filterComponent: RiseCompat,
  },
  {
    title: 'Slumber',
    filterComponent: SlumberCompat,
  },
  {
    title: 'Stinson',
    filterComponent: StinsonCompat,
  },
  {
    title: 'Brooklyn',
    filterComponent: BrooklynCompat,
  },
  {
    title: 'Earlybird',
    filterComponent: EarlybirdCompat,
  },
  {
    title: 'Clarendon',
    filterComponent: ClarendonCompat,
  },
  {
    title: 'Gingham',
    filterComponent: GinghamCompat,
  },
  {
    title: 'Hudson',
    filterComponent: HudsonCompat,
  },
  {
    title: 'Inkwell',
    filterComponent: InkwellCompat,
  },
  {
    title: 'Kelvin',
    filterComponent: KelvinCompat,
  },
  {
    title: 'Lark',
    filterComponent: LarkCompat,
  },
  {
    title: 'Lofi',
    filterComponent: LofiCompat,
  },
  {
    title: 'Toaster',
    filterComponent: ToasterCompat,
  },
  {
    title: 'Valencia',
    filterComponent: ValenciaCompat,
  },
  {
    title: 'Walden',
    filterComponent: WaldenCompat,
  },
  {
    title: 'Willow',
    filterComponent: WillowCompat,
  },
  {
    title: 'Xpro2',
    filterComponent: Xpro2Compat,
  },
  {
    title: 'Aden',
    filterComponent: AdenCompat,
  },
  {
    title: 'Brannan',
    filterComponent: BrannanCompat,
  },
];

class MultImgComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      img: [],
      imgFiltered: [],
      selectedFilterIndex: 0,
    };
  }

  componentDidMount() {
    const alreadySelectedImgs = this.props.route.params?.arrImgs;
    let imgArr = [];
    if (alreadySelectedImgs && !this.props.route?.params?.isEditAdoptPetFlow) {
      alreadySelectedImgs.map((item) => {
        imgArr.push(item);
      });
      this.setState({ img: imgArr }, () => {
        setTimeout(() => {
          this.onPicker();
        }, 1000);
      });
    } else {
      this.checkPermission();
    }
  }

  onExtractImage = ({ nativeEvent }, index) => {
    let { imgFiltered } = this.state;
    // imgFiltered.splice(index, 0, nativeEvent.uri);
    let newArr = this.insertItemAt(index, nativeEvent.uri, imgFiltered);
    this.setState({ imgFiltered: newArr });
  };

  insertItemAt(index, newItem, array) {
    if (
      index < 0 ||
      index >= array.length ||
      array[index] === null ||
      array[index] === undefined
    ) {
      array[index] = newItem;
    }
    return array;
  }

  onSkip = () => {
    this.props.skipPetPhotos();
    setTimeout(() => {
      EventEmitter.emit('updateStep', true);
      const { useradoptionflag } = this.props.homeReducer;
      if (useradoptionflag) {
        this.props.navigation.navigate('StepsVertical');
      } else {
        this.props.navigation.navigate('StepsHorizontal');
      }
    }, 500);
  };

  onNext = () => {
    setTimeout(() => {
      const { selectedFilterIndex, img, imgFiltered } = this.state;
      if (selectedFilterIndex && img.length !== imgFiltered.length) {
        Alert.alert(
          '',
          'Please wait while filters are being applied to all the selected images. ',
        );
        return;
      }
      let arrImgs = [];
      if (selectedFilterIndex) {
        console.log('lenghttttttt', img.length, imgFiltered.length);
        arrImgs = imgFiltered;
      } else {
        img.map((item) => {
          arrImgs.push(item);
        });
      }
      if (arrImgs.length <= 0) {
        Alert.alert('', 'Please upload at least one picture of your pet');
      } else {
        this.props.setFilterImages(arrImgs);
        this.props.setRawImages(img);
        setTimeout(() => {
          if (this.props.route?.params?.isEditAdoptPetFlow) {
            EventEmitter.emit('updateEditImgs', true);
            this.props.navigation.navigate('EditAdoptionPet');
          } else {
            EventEmitter.emit('updateStep', true);
            const { useradoptionflag } = this.props.homeReducer;
            if (useradoptionflag) {
              this.props.navigation.navigate('StepsVertical');
            } else {
              this.props.navigation.navigate('StepsHorizontal');
            }
          }
        }, 100);
      }
    }, 1000);
  };

  checkPermission = () => {
    if (Platform.OS === 'ios') {
      check(PERMISSIONS.IOS.PHOTO_LIBRARY)
        .then((result) => {
          switch (result) {
            case RESULTS.UNAVAILABLE:
              Alert.alert(
                '',
                'This feature is not available (on this device / in this context)',
              );
              break;
            case RESULTS.DENIED:
              this.onPicker();
              break;
            case RESULTS.LIMITED:
              this.onPicker();
              break;
            case RESULTS.GRANTED:
              this.onPicker();
              break;
            case RESULTS.BLOCKED:
              Alert.alert(
                '',
                'The permission is denied and not requestable anymore',
              );
              break;
          }
        })
        .catch((error) => {
          // …
        });
    } else {
      check(PERMISSIONS.ANDROID.PHOTO_LIBRARY)
        .then((result) => {
          switch (result) {
            case RESULTS.UNAVAILABLE:
              this.onPicker();
              break;
            case RESULTS.DENIED:
              this.onPicker();
              break;
            case RESULTS.LIMITED:
              this.onPicker();
              break;
            case RESULTS.GRANTED:
              this.onPicker();
              break;
            case RESULTS.BLOCKED:
              Alert.alert(
                '',
                'The permission is denied and not requestable anymore',
              );
              break;
          }
        })
        .catch((error) => {
          // …
        });
    }
  };

  onPicker = async () => {
    try {
      const response = await openPicker({
        selectedAssets: this.state.img,
        maxSelectedAssets: 3,
        isExportThumbnail: true,
        selectedColor: colours.teal,
        mediaType: 'image',
        isPreview: false,
      });
      if (!response || response.length <= 0) {
        this.props.navigation.pop();
      }
      this.setState({ img: response });
    } catch (e) {
      this.props.navigation.pop();
      console.log(e.code, e.message);
    }
  };

  onSelectFilter = (selectedFilterIndex) => {
    this.setState({ imgFiltered: [], selectedFilterIndex });
  };

  renderItem(item, index) {
    const FilterComponent = item.filterComponent;
    let aImg = ``;
    const { img } = this.state;
    if (img && img.length > 0) {
      aImg = { uri: img[0].path };
    }
    const image = (
      <Image
        style={style.filterSelector}
        source={aImg}
        resizeMode={'contain'}
      />
    );
    return (
      <TouchableOpacity onPress={() => this.onSelectFilter(index)}>
        <Text style={style.filterTitle}>{item.title}</Text>
        <FilterComponent image={image} />
      </TouchableOpacity>
    );
  }

  renderMainImg(item, index) {
    const { selectedFilterIndex } = this.state;
    let aImg = { uri: item.path };
    const SelectedFilter = FILTERS[selectedFilterIndex].filterComponent;
    return (
      <>
        {!selectedFilterIndex ? (
          <Image source={aImg} style={style.img} />
        ) : (
          <SelectedFilter
            disableCache={false}
            onExtractImage={(aEvent) => {
              console.log('aaaaeeeeeee', aEvent);
              this.onExtractImage(aEvent, index);
            }}
            extractImageEnabled={true}
            style={{ justifyContent: 'center' }}
            image={<Image style={style.img} source={aImg} />}
          />
        )}
      </>
    );
  }

  renderMainList() {
    const { img } = this.state;
    return (
      <FlatList
        bounces={false}
        style={{ paddingHorizontal: 10 }}
        data={img}
        nitialNumToRender={img.length}
        maxToRenderPerBatch={img.length}
        keyExtractor={(item, index) => index.toString()}
        horizontal={true}
        renderItem={({ item, index }) => this.renderMainImg(item, index)}
      />
    );
  }

  renderSelectBtn() {
    return (
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          marginTop: 10,
        }}
      >
        <RoundedBtn
          title="Select Images"
          bgColor={colours.transparent}
          borderColor={colours.teal}
          txtColor={colours.teal}
          onPress={() => this.checkPermission()}
        />
      </View>
    );
  }

  render() {
    StatusBar.setBarStyle('dark-content');
    return (
      <SafeAreaView style={style.container} edges={['top']}>
        <AdoptionHeader navigation={this.props.navigation} step={4} />
        {/* {this.renderSelectBtn()} */}
        {this.renderMainList()}
        <FlatList
          bounces={false}
          data={FILTERS}
          keyExtractor={(item) => item.title}
          horizontal={true}
          style={{ maxHeight: 150, marginLeft: 10 }}
          contentContainerStyle={style.filterView}
          renderItem={({ item, index }) => this.renderItem(item, index)}
        />
        <ArrowBtn bgColor={colours.teal} onPress={() => this.onNext()} />
      </SafeAreaView>
    );
  }
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingBottom: 20,
    backgroundColor: colours.white,
  },
  img: {
    width: 300,
    height: 300,
    margin: 10,
    alignSelf: 'center',
  },
  filterSelector: {
    width: 100,
    height: 100,
    margin: 5,
  },
  filterTitle: {
    color: colours.teal,
    textAlign: 'center',
    fontSize: 14,
  },
  filterView: {
    justifyContent: 'center',
  },
});

export const mapStateToPros = (aReducer) => {
  return aReducer;
};
export const mapDispatchToPros = (dispatch) => ({
  setFilterImages: (arrImgs) => dispatch(setFilterImages(arrImgs)),
  setRawImages: (arrImgs) => dispatch(setRawImages(arrImgs)),
  skipPetPhotos: () => dispatch(skipPetPhotos()),
});

export default connect(mapStateToPros, mapDispatchToPros)(MultImgComponent);
