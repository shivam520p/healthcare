import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native'
import { rfs, rh, rw } from '../../utils'
import { fonts } from '../../config'

type Props = {
  title: string
  onBackPress?: () => void,
  isLocation?: boolean;
}

const ScreenHeader: React.FC<Props> = ({ title, onBackPress, isLocation }) => {
  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={onBackPress}
          activeOpacity={0.7}
          style={styles.backButton}
        >
          <Image
            source={require('../../assets/images/back-arrow.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <View style={styles.titleRow}>
          {isLocation && <Image
            source={require('../../assets/images/location.png')}
            style={styles.locationIcon}
          />}
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        </View>
      </View>
    </>
  )
}
const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
  },
  container: {
    height: rh(7),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rw(3),
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    padding: rw(1),
    marginRight: rw(4),
    transform: [{ rotate: '-180deg' }],
  },
  backIcon: {
    width: rw(8),
    height: rw(8),
    resizeMode: 'contain',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationIcon: {
    width: rw(7),
    height: rw(7),
    resizeMode: 'contain',
    marginRight: rw(2),
  },
  title: {
    fontSize: rfs(2.4),
    color: '#000000',
    textTransform: 'capitalize',
    fontFamily: fonts.medium
  },
})

export default ScreenHeader
