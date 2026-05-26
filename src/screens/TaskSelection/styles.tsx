import { StyleSheet } from 'react-native';
import { horizontalScale, moderateScale, verticalScale } from '../../theme/metrics';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: horizontalScale(20),
    },
    title: {
        fontSize: moderateScale(22),
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: verticalScale(20),
    },
    buttonContainer:{
        flexDirection: 'row',
        gap: horizontalScale(10),
        paddingHorizontal: horizontalScale(20),
    }
})