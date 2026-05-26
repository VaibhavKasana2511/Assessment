import { StyleSheet } from "react-native";
import { moderateScale } from "../../theme/metrics";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        padding: moderateScale(16),
        borderRadius: moderateScale(16),
        backgroundColor: 'white',
        width: '80%',
        alignItems: 'flex-start',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'black',
    },
    cardContent: {
        fontSize: 16,
        color: 'black',
    },
})