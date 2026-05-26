import {StyleSheet} from 'react-native';
import {moderateScale} from '../../theme/metrics';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  searchWrapper: {
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(24),
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    paddingHorizontal: moderateScale(16),
    paddingBottom: moderateScale(24),
    flexGrow: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: moderateScale(32),
  },
  loadingText: {
    marginTop: moderateScale(12),
    fontSize: moderateScale(15),
    color: '#6B7280',
  },
  errorTitle: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    color: '#111827',
    marginBottom: moderateScale(8),
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: moderateScale(14),
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: moderateScale(20),
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: moderateScale(16),
    marginBottom: moderateScale(8),
    padding: moderateScale(12),
    backgroundColor: '#FEF2F2',
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  errorBannerText: {
    flex: 1,
    fontSize: moderateScale(13),
    color: '#B91C1C',
    marginRight: moderateScale(8),
  },
  retryLink: {
    fontSize: moderateScale(13),
    fontWeight: '600',
    color: '#087540',
  },
  footer: {
    paddingTop: moderateScale(18),
    paddingBottom: moderateScale(28),
    alignItems: 'center',
  },
  footerInner: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(10),
    paddingVertical: moderateScale(14),
    paddingHorizontal: moderateScale(14),
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: moderateScale(12),
  },
  footerText: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: '#065F46',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: moderateScale(48),
  },
  emptyTitle: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#374151',
    marginBottom: moderateScale(4),
  },
  emptySubtitle: {
    fontSize: moderateScale(14),
    color: '#9CA3AF',
  },
});
