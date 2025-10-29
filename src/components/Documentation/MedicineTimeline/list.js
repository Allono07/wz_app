import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import colours from '../../../constants/colours';
import Icon from 'react-native-vector-icons/FontAwesome';
import moment from 'moment';
import fonts from '../../../constants/fonts';

const LeftView = ({ date }) => {
  return (
    <View style={style.leftContainer}>
      <View style={style.line} />
      <Text style={style.text} numberOfLines={2}>
        {moment(date).format('DD')} {'\n'}
        {moment(date).format('MMM')}
      </Text>
    </View>
  );
};

const RightView = ({ data, date, navigation, petId }) => {
  let petHealthAssessmentid = null;
  return (
    <View style={style.rightContainer}>
      {data.map((item, index) => {
        petHealthAssessmentid = item.petHealthAssessmentid;
        if (index >= 2) return null;
        return (
          <View style={style.eventView}>
            <Image
              source={{
                uri: item.iconsUrl,
              }}
              style={{
                height: 20,
                width: 20,
                marginBottom: 5,
                tintColor: colours.txtTeal,
              }}
            />
            <Text style={style.eventTitle}>{item.eventName}</Text>
          </View>
        );
      })}
      <View style={style.rightIconView}>
        <Icon
          name={'chevron-right'}
          color={colours.white}
          size={20}
          onPress={() => {
            navigation.navigate('MedicalDocs', {
              petId,
              date,
              petHealthAssessmentid,
              eventsArr: data,
            });
          }}
        />
      </View>
    </View>
  );
};

const ListItem = ({ date, item, navigation, petId }) => {
  let outArr = item.mdEventAnswers;

  return (
    <View style={style.itemContainer}>
      <LeftView date={date} />
      <RightView
        data={outArr}
        date={date}
        navigation={navigation}
        petId={petId}
      />
    </View>
  );
};

const TimelineList = ({ petId, data, navigation }) => {
  return (
    <>
      {data.map((item, index) => {
        return (
          <ListItem
            date={item.createdOn}
            item={item}
            navigation={navigation}
            petId={petId}
            key={index}
          />
        );
      })}
    </>
  );
};

const style = StyleSheet.create({
  text: {
    color: colours.yellow,
    marginHorizontal: 10,
    fontSize: fonts.fSizeFormLabel,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  leftContainer: {
    flexDirection: 'column',
    marginLeft: 10,
    justifyContent: 'flex-start',
  },
  line: {
    height: 50,
    width: 2,
    backgroundColor: '#999',
    marginLeft: 25,
  },
  text: {
    fontWeight: 'bold',
    color: colours.white,
    fontSize: 16,
    marginVertical: 10,
    width: 50,
    textAlign: 'center',
  },
  rightContainer: {
    marginLeft: 20,
    marginTop: 40,
    borderRadius: 20,
    maxWidth: '78%',
    height: 80,
    backgroundColor: colours.txtBgTeal,
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  eventView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
  },
  eventTitle: {
    color: colours.txtTeal,
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
  },
  rightIconView: {
    backgroundColor: colours.teal,
    borderRadius: 20,
    marginRight: 20,
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default TimelineList;
