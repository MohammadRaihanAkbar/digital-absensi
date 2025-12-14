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
    paddingBottom: 120, // ruang buat BottomNav
    alignItems: 'center', // supaya isi ScrollView di tengah
  },

  scrollAreaCentered: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingBottom: 120,
  },

  // === BOXES & CARD ===
  glassBox: {
    width: width * 0.9,
    padding: 25,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  centerBox: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: 25,
    padding: 40,
    width: width * 0.85,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },

  // === TEXT & IMAGE ===
  logoImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 20,
  },

  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
  },

  subtitle: {
    color: '#A9B3C1',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },

  // === INPUTS & BUTTONS ===
  input: {
    width: '100%',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    color: 'white',
    marginBottom: 15,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },

  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },

  // === HEADER ===
  headerContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderBottomWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },

  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
  },

  // === CARD CONTENT ===
  card: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
    padding: 18,
    marginVertical: 8,
    width: width * 0.85,
    alignSelf: 'center', // ini penting biar card di tengah
  },

  cardTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },

  cardSubtitle: {
    color: '#A9B3C1',
    fontSize: 13,
  },

  cardCount: {
    color: '#38BDF8',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 6,
  },

  // === EVENT IMAGES ===
  eventImage: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    resizeMode: 'cover',
  },

  eventContent: {
    padding: 15,
  },

  // === QR SECTION ===
  qrSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginVertical: 20,
  },

  qrButton: {
    backgroundColor: '#1E3A8A',
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 25,
    alignItems: 'center',
    width: width * 0.35,
  },

  qrButtonText: {
    color: 'white',
    fontSize: 14,
    marginTop: 5,
  },

  qrBox: {
    marginTop: 20,
    alignItems: 'center',
  },

  scanner: {
    width: width * 0.9,
    height: height * 0.5,
    borderRadius: 15,
    overflow: 'hidden',
  },

  resultText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
  },

  // === BOTTOM NAV ===
    bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderTopWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    height: 65,
    width: '100%',
    position: 'absolute', // balik ke absolute
    bottom: 0,
    left: 0,
    paddingBottom: Platform.OS === 'ios' ? 20 : 10,
    zIndex: 100,
  },

  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  navText: {
    color: '#A9B3C1',
    fontSize: 12,
    marginTop: 2,
  },

  navTextActive: {
    color: '#60A5FA',
    fontSize: 12,
    marginTop: 2,
  },

  // === PROFILE ===
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#2563EB',
    marginBottom: 15,
  },

  profileInfoBox: {
    width: '100%',
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },

  infoLabel: {
    color: '#A9B3C1',
    fontSize: 13,
  },

  infoValue: {
    color: 'white',
    fontSize: 15,
    marginBottom: 8,
  },

  buttonSecondary: {
    backgroundColor: 'gray',
    marginTop: 10,
  },

  // === EVENT FORM ===
  imagePickerButton: {
    marginTop: 10,
  },

  eventImagePreview: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginTop: 12,
  },

  buttonSecondary: {
    backgroundColor: '#64748B',
    marginTop: 10,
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
cardNoPadding: { padding: 0, overflow: 'hidden' },

// === BUTTON VARIANTS ===
buttonSecondary: { backgroundColor: '#64748B', marginTop: 10 },
buttonDanger: { backgroundColor: '#DC2626', marginTop: 10 },

// === IMAGE PREVIEW ===
eventImagePreview: {
  width: '100%',
  height: 180,
  borderRadius: 12,
  marginTop: 12,
},
eventDetailImage: {
  width: '100%',
  height: 200,
  borderRadius: 14,
  marginBottom: 12,
},

// === DETAIL TEXT ===
detailLabel: { color: '#A9B3C1', fontSize: 13, marginTop: 8 },
detailValue: { color: 'white', fontSize: 15 },

eventImage: {
  width: '100%',
  height: 160,
  backgroundColor: '#2a2f3a', // biar ga abu-abu
  borderTopLeftRadius: 16,
  borderTopRightRadius: 16,
},
profileImage: {
  width: 120,
  height: 120,
  borderRadius: 60,
  borderWidth: 3,
  borderColor: '#2563EB',
  marginBottom: 15,
},

profileCard: {
  width: '100%',
  marginTop: 20,
  backgroundColor: 'rgba(255,255,255,0.05)',
  borderRadius: 12,
  padding: 15,
  borderWidth: 1,
  borderColor: 'rgba(255,255,255,0.1)',
},

profileLabel: {
  color: '#A9B3C1',
  fontSize: 13,
},

profileValue: {
  color: 'white',
  fontSize: 15,
  marginBottom: 8,
},






});
