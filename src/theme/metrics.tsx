import {Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

const guidelineBaseWidth = 428;
const guidelineBaseHeight = 926;

const horizontalScale = (size: number) => (width / guidelineBaseWidth) * size;
const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;
const moderateScale = (size: number, factor = 0.8) =>
  size + (verticalScale(size) - size) * factor;

export {horizontalScale, verticalScale, moderateScale};