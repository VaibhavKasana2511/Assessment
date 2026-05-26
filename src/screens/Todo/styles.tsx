import { StyleSheet } from 'react-native';
import { horizontalScale, moderateScale, verticalScale } from '../../theme/metrics';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        padding: moderateScale(12),
    },
    header: {
        marginBottom: verticalScale(12),
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: verticalScale(10),
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ddd',
    },
    checkbox: {
        width: moderateScale(24),
        height: moderateScale(24),
        borderWidth: moderateScale(1),
        borderColor: '#333',
        marginRight: horizontalScale(10),
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxInner: {
        width: moderateScale(14),
        height: moderateScale(14),
        backgroundColor: '#333',
    },
    title: {
        flex: 1,
        color: '#111',
    },
    titleCompleted: {
        textDecorationLine: 'line-through',
        color: '#777',
    },
    btn: {
        paddingHorizontal: horizontalScale(10),
        paddingVertical: verticalScale(6),
    },
    btnText: {
        color: '#0066cc',
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: horizontalScale(8),
        marginTop: 8,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#bbb',
        paddingHorizontal: horizontalScale(10),
        paddingVertical: verticalScale(8),
        borderRadius: 4,
        color: '#111',
    },
    sectionText: {
        color: '#111',
        marginBottom: verticalScale(6),
    },
    undoBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: verticalScale(10),
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#ddd',
        marginTop: verticalScale(8),
    },
    undoText: {
        color: '#111',
        flex: 1,
        marginRight: horizontalScale(10),
    },
})