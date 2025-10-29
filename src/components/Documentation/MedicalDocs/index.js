import moment from 'moment';
import React from 'react';
import {
  View,
  Text,
  Alert,
  FlatList,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';
import { connect } from 'react-redux';
import { CLOSE } from '../../../assets/images';
import colours from '../../../constants/colours';
import RoundedBtn from '../../common/roundedBtn';
import AppHeader from '../../common/header';
import styles from './styles';
import NotesMedical from './notes';
import PrescriptionMedical from './prescriptions';
import PhotosMedical from './photos';
import XraysMedical from './xrays';
import {
  getDocFiles,
  saveMedPrescFiles,
  saveMedPhotFiles,
  saveMedXrayFiles,
  createMedDoc,
  resetCreateMedDoc,
} from '../../../actions/docActions';
import { isEventRecordPresent } from '../../../constants/appFns';
import AppLoader from '../../common/appLoader';
import EventEmitter from 'react-native-eventemitter';
import ImageResizer from '@bam.tech/react-native-image-resizer';

const NOTES_ID = 1;
const PRESCRIPTION_ID = 3;
const PHOTOS_ID = 4;
const XRAYS_ID = 2;

class MedicalDocsComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      date: props.route.params.date,
      petId: props.route.params.petId,
      petHealthAssessmentid: props.route.params.petHealthAssessmentid,
      eventsArr: props.route.params.eventsArr,
      notes: '',
      prescription: [],
      photos: [],
      xray: [],
      isNotesPresent: isEventRecordPresent(NOTES_ID),
      isPrescriptionPresent: isEventRecordPresent(PRESCRIPTION_ID),
      isPhotosPresent: isEventRecordPresent(PHOTOS_ID),
      isXraysPresent: isEventRecordPresent(XRAYS_ID),
      docFiles: null,
      docFilesErr: null,
      saveMedPresc: null,
      saveMedPrescErr: null,
      saveMedPhot: null,
      saveMedPhotErr: null,
      saveMedXray: null,
      saveMedXrayErr: null,
      createRes: null,
      createErr: null,
      isSaveApiCalled: false,
    };
  }

  componentDidMount() {
    if (this.state.petHealthAssessmentid) {
      this.props.getDocFiles(this.state.petHealthAssessmentid);
    }
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    const { docReducer } = nextProps;
    let {
      loading,
      docFiles,
      docFilesErr,
      saveMedPresc,
      saveMedPrescErr,
      saveMedPhot,
      saveMedPhotErr,
      saveMedXray,
      saveMedXrayErr,
      createRes,
      createErr,
    } = prevState;
    if (docReducer.loading != loading) {
      loading = docReducer.loading;
    }
    if (docReducer.docFiles != docFiles) {
      docFiles = docReducer.docFiles;
    }
    if (docReducer.docFilesErr != docFilesErr) {
      docFilesErr = docReducer.docFilesErr;
    }
    if (docReducer.saveMedPresc && docReducer.saveMedPresc != saveMedPresc) {
      saveMedPresc = docReducer.saveMedPresc;
    }
    if (docReducer.saveMedPrescErr != saveMedPrescErr) {
      saveMedPrescErr = docReducer.saveMedPrescErr;
    }
    if (docReducer.saveMedPhot && docReducer.saveMedPhot != saveMedPhot) {
      saveMedPhot = docReducer.saveMedPhot;
    }
    if (docReducer.saveMedPhotErr != saveMedPhotErr) {
      saveMedPhotErr = docReducer.saveMedPhotErr;
    }
    if (docReducer.saveMedXray && docReducer.saveMedXray != saveMedXray) {
      saveMedXray = docReducer.saveMedXray;
    }
    if (docReducer.saveMedXrayErr != saveMedXrayErr) {
      saveMedXrayErr = docReducer.saveMedXrayErr;
    }
    if (docReducer.createRes != createRes) {
      createRes = docReducer.createRes;
    }
    if (docReducer.createErr && docReducer.createErr != createErr) {
      createErr = docReducer.createErr;
    }
    return {
      loading,
      docFiles,
      docFilesErr,
      saveMedPresc,
      saveMedPrescErr,
      saveMedPhot,
      saveMedPhotErr,
      saveMedXray,
      saveMedXrayErr,
      createRes,
      createErr,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    let {
      docFiles,
      saveMedPresc,
      saveMedPhot,
      saveMedXray,
      prescription,
      photos,
      xray,
      createRes,
      createErr,
      isSaveApiCalled,
    } = this.state;
    if (docFiles && docFiles != prevState.docFiles) {
      this.handleApiResponse(docFiles);
    }
    if (
      !isSaveApiCalled &&
      saveMedPresc &&
      saveMedPresc.length === prescription.length &&
      saveMedPhot &&
      saveMedPhot.length === photos.length &&
      saveMedXray &&
      saveMedXray.length === xray.length
    ) {
      this.callSaveAPi();
    }
    if (createRes && createRes != prevState.createRes) {
      this.goToHome();
    } else if (createErr && createErr != prevState.createErr) {
      this.setState({ isSaveApiCalled: false });
    }
  }

  goToHome() {
    EventEmitter.emit('reloadMedDoc', true);
    setTimeout(() => {
      this.props.navigation.navigate('MedicineTimeline');
    }, 500);
  }

  callSaveAPi() {
    this.setState({ isSaveApiCalled: true });
    const {
      date,
      eventsArr,
      notes,
      saveMedPresc,
      saveMedPhot,
      saveMedXray,
      petId,
      petHealthAssessmentid,
    } = this.state;
    const arrayOfIds = [];
    eventsArr.map((aEvent) => {
      arrayOfIds.push(`${aEvent.haEventid}`);
    });
    let medicalDocData = [
      {
        categoryId: `${NOTES_ID}`,
        txtNotes: notes,
      },
      {
        categoryId: `${PRESCRIPTION_ID}`,
        imageUrlList: saveMedPresc,
      },
      {
        categoryId: `${PHOTOS_ID}`,
        imageUrlList: saveMedPhot,
      },
      {
        categoryId: `${XRAYS_ID}`,
        imageUrlList: saveMedXray,
      },
    ];
    let petMedicalEvents = {
      mdEventIds: arrayOfIds,
      medicalDocData,
    };
    let isEdit = false;
    if (petHealthAssessmentid) {
      petMedicalEvents.healthAsstId = `${petHealthAssessmentid}`;
      isEdit = true;
    } else {
      petMedicalEvents.createdDate = `${date}`;
    }
    let aObj = {
      petMedicalEvents,
      petId: `${petId}`,
    };
    this.props.createMedDoc(aObj, isEdit);
  }

  handleApiResponse(docFiles) {
    docFiles.map((aDoc) => {
      if (aDoc.categoryId === NOTES_ID && aDoc.textAsnwer) {
        this.setState({ notes: aDoc.textAsnwer, isNotesPresent: false }, () => {
          this.setState({ isNotesPresent: isEventRecordPresent(NOTES_ID) });
        });
      } else if (aDoc.categoryId === PRESCRIPTION_ID && aDoc.imageurl) {
        this.setState(
          { prescription: aDoc.imageurl, isPrescriptionPresent: false },
          () => {
            this.setState({
              isPrescriptionPresent: isEventRecordPresent(PRESCRIPTION_ID),
            });
          },
        );
      } else if (aDoc.categoryId === PHOTOS_ID && aDoc.imageurl) {
        this.setState({ photos: aDoc.imageurl, isPhotosPresent: false }, () => {
          this.setState({ isPhotosPresent: isEventRecordPresent(PHOTOS_ID) });
        });
      } else if (aDoc.categoryId === XRAYS_ID && aDoc.imageurl) {
        this.setState({ xray: aDoc.imageurl, isXraysPresent: false }, () => {
          this.setState({ isXraysPresent: isEventRecordPresent(XRAYS_ID) });
        });
      }
    });
  }

  getSelectedIds = () => {
    const { eventsArr } = this.state;
    let arr = [];
    eventsArr.map((item) => {
      arr.push(item.haEventid);
    });
    return arr;
  };

  resizeImages = async (imageArray) => {
    try {
      const resizedImages = await Promise.all(
        imageArray.map(async (imageUri) => {
          const resizedImageUri = await ImageResizer.createResizedImage(
            imageUri,
            400,
            400,
            'JPEG',
            70,
          );
          return resizedImageUri;
        }),
      );

      return resizedImages;
    } catch (error) {
      console.error('Error resizing images:', error);
      return [];
    }
  };

  onNext() {
    const { prescription, photos, xray } = this.state;
    if (prescription && prescription.length > 0) {
      if (`${prescription[0]}`.includes('file://')) {
        let prescArr = [];
        prescription.map((item) => {
          prescArr.push(item.path ? item.path : item);
        });
        let aArr = [];
        this.resizeImages(prescArr).then((resizedImageArray) => {
          resizedImageArray.map((aItem) => {
            aArr.push(aItem.uri);
          });
          console.log('presrrr', aArr);
          this.props.saveMedPrescFiles(aArr);
        });
      } else {
        this.setState({ saveMedPresc: prescription });
      }
    } else {
      this.setState({ saveMedPresc: [] });
    }
    if (photos && photos.length > 0) {
      if (`${photos[0]}`.includes('file://')) {
        let photosArr = [];
        photos.map((item) => {
          photosArr.push(item.path ? item.path : item);
        });
        let aArr = [];
        this.resizeImages(photosArr).then((resizedImageArray) => {
          resizedImageArray.map((aItem) => {
            aArr.push(aItem.uri);
          });
          console.log('photosrrr', aArr);
          this.props.saveMedPhotFiles(aArr);
        });
      } else {
        this.setState({ saveMedPhot: photos });
      }
    } else {
      this.setState({ saveMedPhot: [] });
    }
    if (xray && xray.length > 0) {
      if (`${xray[0]}`.includes('file://')) {
        let xrayArr = [];
        xray.map((item) => {
          xrayArr.push(item.path ? item.path : item);
        });
        let aArr = [];
        this.resizeImages(xrayArr).then((resizedImageArray) => {
          resizedImageArray.map((aItem) => {
            aArr.push(aItem.uri);
          });
          console.log('xrrr', aArr);
          this.props.saveMedXrayFiles(aArr);
        });
      } else {
        this.setState({ saveMedXray: xray });
      }
    } else {
      this.setState({ saveMedXray: [] });
    }
  }

  onDeleteItem = (item) => {
    const { eventsArr } = this.state;
    if (eventsArr.length >= 1) {
      Alert.alert('', 'Are you sure you want to delete?', [
        {
          text: 'No',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: () => {
            let arrUpdated = eventsArr;
            arrUpdated.splice(
              arrUpdated.findIndex((a) => a.haEventid === item.haEventid),
              1,
            );
            this.setState({ eventsArr: arrUpdated });
          },
        },
      ]);
    }
  };

  renderItem(item, index) {
    const { eventsArr } = this.state;
    return (
      <View>
        <View style={styles.imgView}>
          <Image
            source={{
              uri: item.iconsUrl
                ? item.iconsUrl
                : 'https://img.favpng.com/15/8/8/injection-cartoon-png-favpng-684jaQJnie9zrFA7MtQP75rKg.jpg',
            }}
            style={{ height: 20, width: 20, tintColor: colours.teal }}
          />
          {eventsArr.length > 1 ? (
            <TouchableOpacity onPress={() => this.onDeleteItem(item)}>
              <View style={styles.closeView}>
                <Image source={CLOSE} style={styles.imgClose(colours.white)} />
              </View>
            </TouchableOpacity>
          ) : null}
        </View>
        <Text style={styles.txtTitle2(colours.teal)} numberOfLines={2}>
          {item.eventName}
        </Text>
      </View>
    );
  }

  renderEvents() {
    const { eventsArr } = this.state;
    return (
      <View style={styles.viewEvents}>
        <FlatList
          horizontal
          data={eventsArr}
          renderItem={({ item, index }) => {
            return this.renderItem(item, index);
          }}
        />
      </View>
    );
  }

  renderDate() {
    const { date } = this.state;
    return (
      <View style={styles.rowView}>
        <Text style={styles.txtDate}>{moment(date).format('DD MMM YYYY')}</Text>
      </View>
    );
  }

  render() {
    const {
      loading,
      isNotesPresent,
      isPrescriptionPresent,
      isPhotosPresent,
      isXraysPresent,
      notes,
      prescription,
      photos,
      xray,
    } = this.state;
    StatusBar.setBarStyle('dark-content');
    return (
      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: colours.white }}
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        enabled
        keyboardVerticalOffset={Platform.select({ ios: 20, android: 500 })}
      >
        <AppLoader loading={loading} />
        {Platform.OS === 'android' && <View style={{ height: 50 }} />}
        <AppHeader
          navigation={this.props.navigation}
          hideStep
          title="Medical Details"
        />
        <View style={styles.container}>
          <ScrollView
            bounces={false}
            showsVerticalScrollIndicator={false}
            automaticallyAdjustKeyboardInsets
          >
            {this.renderDate()}
            {this.renderEvents()}
            {isNotesPresent && (
              <NotesMedical
                notes={notes}
                onEditNotes={(txtNotes) => this.setState({ notes: txtNotes })}
              />
            )}
            {isPrescriptionPresent && (
              <PrescriptionMedical
                arrImgs={prescription}
                onAddPrescriptionImages={(arrImgs) =>
                  this.setState({ prescription: arrImgs })
                }
              />
            )}
            {isPhotosPresent && (
              <PhotosMedical
                arrImgs={photos}
                onAddPhotos={(arrImgs) => this.setState({ photos: arrImgs })}
              />
            )}
            {isXraysPresent && (
              <XraysMedical
                arrImgs={xray}
                onAddXrayImages={(arrImgs) => this.setState({ xray: arrImgs })}
              />
            )}
          </ScrollView>
          <RoundedBtn
            title="Save"
            bgColor={colours.teal}
            txtColor={colours.white}
            onPress={() => this.onNext()}
          />
        </View>
      </KeyboardAvoidingView>
    );
  }

  componentWillUnmount() {
    this.setState({ isSaveApiCalled: false });
    this.props.resetCreateMedDoc();
    StatusBar.setBarStyle('light-content');
  }
}

export const mapStateToPros = (aReducer) => {
  return aReducer;
};

export const mapDispatchToPros = (dispatch) => ({
  getDocFiles: (medicalDocId) => dispatch(getDocFiles(medicalDocId)),
  saveMedPrescFiles: (files) => dispatch(saveMedPrescFiles(files)),
  saveMedPhotFiles: (files) => dispatch(saveMedPhotFiles(files)),
  saveMedXrayFiles: (files) => dispatch(saveMedXrayFiles(files)),
  resetCreateMedDoc: () => dispatch(resetCreateMedDoc()),
  createMedDoc: (reqObj, isEdit) => dispatch(createMedDoc(reqObj, isEdit)),
});

export default connect(mapStateToPros, mapDispatchToPros)(MedicalDocsComponent);
