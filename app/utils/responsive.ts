import {
    responsiveWidth,
    responsiveHeight,
    responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const rw = (val: number) => responsiveWidth(val);
export const rh = (val: number) => responsiveHeight(val);
export const rfs = (val: number) => responsiveFontSize(val);
