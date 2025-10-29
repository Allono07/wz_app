import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from './styles';
import { TAB_DOG, TAB_CAT } from '../../assets/images';
import { calculateAge } from '../../constants/appFns';
import moment from 'moment';

export const PP = ({ petprofiledetails }) => {
  let aSubSpecies = petprofiledetails.subSpecies.name;
  let aSpecies = petprofiledetails.subSpecies.species.name;
  return (
    <View>
      <Text style={styles.txtLabel}>Name</Text>
      <Text style={styles.txtValue}>{petprofiledetails.petName}</Text>
      <Text style={styles.txtLabel}>Species</Text>
      <View style={styles.imgView}>
        <Image
          source={aSpecies === 'Dog' ? TAB_DOG : TAB_CAT}
          style={styles.img}
        />
      </View>
      <Text style={[styles.txtValue, { marginLeft: 8 }]}>{aSpecies}</Text>
      <Text style={styles.txtLabel}>Sub Species</Text>
      <Text style={styles.txtValue}>{aSubSpecies}</Text>
      <Text style={styles.txtLabel}>Age</Text>
      <Text style={styles.txtValue}>
        {calculateAge(petprofiledetails.ageMonths)}
      </Text>
      <Text style={styles.txtLabel}>Gender</Text>
      <Text style={styles.txtValue}>{petprofiledetails.gender}</Text>
      {petprofiledetails.dateOfBirth && (
        <Text style={styles.txtLabel}>Date of Birth</Text>
      )}
      {petprofiledetails.dateOfBirth && (
        <Text style={styles.txtValueUnderline}>
          {moment(petprofiledetails.dateOfBirth).format('DD-MM-YYYY')}
        </Text>
      )}
      <Text style={styles.txtLabel}>Known health conditions</Text>
      <Text style={styles.txtValueBg} numberOfLines={0}>
        {petprofiledetails.knownHealthConditions}
      </Text>
      <Text style={styles.txtLabel}>Special care needed</Text>
      <Text style={styles.txtValueBg} numberOfLines={0}>
        {petprofiledetails.specialCareNeeded}
      </Text>
    </View>
  );
};

export default PP;
