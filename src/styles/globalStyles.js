import { StyleSheet, Dimensions, Platform } from 'react-native';
const { width, height } = Dimensions.get('window');

export const globalStyles = StyleSheet.create({
  // === GENERAL CONTAINERS ===
  container: {
    flex: 1,
    backgroundColor: '#0B1120',
  },

  centerContainer: {
    flex: 1,
    backgroundColor: '#0B1120',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // === SCROLL AREA ===
  scrollArea: {
    paddingVertical: 20,
    paddingBottom: 120,
    alignItems: 'center',
  },

  scrollAreaCentered: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingBottom: 120,
  },

  // === BOXES & CARD ===
  glassBox: {
    width: width * 0.92,
    padding: 24,
    borderRadius: 28,
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },

  centerBox: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    borderRadius: 32,
    padding: 40,
    width: width * 0.88,
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 25,
    shadowOffset: { width: 0, height: 12 },
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },

  // === TEXT & IMAGE ===
  logoImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 20,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.5,
  },

  subtitle: {
    color: '#94A3B8',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
    fontWeight: '500',
  },

  // === INPUTS & BUTTONS ===
  input: {
    width: '100%',
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    color: '#FFFFFF',
    marginBottom: 18,
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    fontSize: 16,
    fontWeight: '500',
  },

  button: {
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 18,
    width: '100%',
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#3B82F6',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },

  buttonSecondary: {
    backgroundColor: 'rgba(71, 85, 105, 0.8)',
    marginTop: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },

  buttonDanger: {
    backgroundColor: 'rgba(239, 68, 68, 0.9)',
    marginTop: 12,
  },

  // === HEADER ===
  headerContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },

  // === CARD CONTENT ===
  card: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderRadius: 24,
    padding: 0,
    marginVertical: 12,
    width: width * 0.92,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
  },

  cardContent: {
    padding: 20,
  },

  cardTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: -0.3,
  },

  cardSubtitle: {
    color: '#94A3B8',
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
  },

  cardCount: {
    color: '#60A5FA',
    fontSize: 18,
    fontWeight: '900',
    marginTop: 10,
  },

  // === EVENT IMAGES ===
  eventImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#1E293B',
    resizeMode: 'cover',
  },

  eventDetailImage: {
    width: '100%',
    height: 240,
    borderRadius: 24,
    marginBottom: 20,
    backgroundColor: '#1E293B',
  },

  // === PROFILE ===
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: '#3B82F6',
    marginBottom: 20,
    backgroundColor: '#1E293B',
    shadowColor: '#3B82F6',
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },

  profileInfoBox: {
    width: '100%',
    marginTop: 24,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },

  infoLabel: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 6,
  },

  infoValue: {
    color: '#F8FAFC',
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 20,
  },

  // === BOTTOM NAV ===
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    height: 90,
    width: '100%',
    position: 'absolute',
    bottom: 0,
    left: 0,
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
    zIndex: 100,
  },

  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },

  navText: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 6,
    fontWeight: '600',
  },

  navTextActive: {
    color: '#3B82F6',
    fontSize: 11,
    marginTop: 6,
    fontWeight: '800',
  },

  navCenterBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -40,
    shadowColor: '#3B82F6',
    shadowOpacity: 0.6,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
    borderWidth: 5,
    borderColor: '#0B1120',
    elevation: 10,
  },

  // === HELPERS ===
  flex1: { flex: 1 },
  scrollPadBottom100: { paddingBottom: 100 },
  scrollPadBottom120: { paddingBottom: 120 },
  centerText: { textAlign: 'center' },
  mt10: { marginTop: 10 },
  mt15: { marginTop: 15 },
  mt20: { marginTop: 20 },
  mt25: { marginTop: 25 },

  // === DETAIL TEXT ===
  detailLabel: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 16,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1
  },
  detailValue: {
    color: '#F1F5F9',
    fontSize: 16,
    lineHeight: 26,
    marginTop: 6,
    fontWeight: '500'
  },

  // === MANAGE STUDENTS ===
  studentCard: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: width * 0.92,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  studentName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  studentNim: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 4,
    fontWeight: '600',
  },

  // === SECTION HEADER ===
  sectionHeader: {
    width: width * 0.92,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    marginTop: 10,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  accentBar: {
    width: 4,
    height: 20,
    backgroundColor: '#3B82F6',
    borderRadius: 2,
    marginRight: 10,
  },
});