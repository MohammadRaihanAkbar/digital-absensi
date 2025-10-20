import { StyleSheet, Dimensions } from 'react-native'
const { width, height } = Dimensions.get('window')

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1930',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Splash & Center Content
  centerBox: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 20,
    padding: 40,
    width: width * 0.8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },

  // Glass effect container (Login, QR)
  glassBox: {
    width: width * 0.85,
    padding: 25,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    backdropFilter: 'blur(10px)',
  },

  // Logo
  logoImage: {
    width: 100,
    height: 100,
    marginBottom: 20,
    resizeMode: 'contain',
  },

  // Text styles
  title: {
    color: 'white',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 10,
  },
  subtitle: {
    color: '#B0C4DE',
    fontSize: 14,
    marginBottom: 20,
  },

  // Input
  input: {
    width: '100%',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    color: 'white',
    marginBottom: 15,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },

  // Button
  button: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#1E40AF',
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },

  // Header
  headerContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderBottomWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
  },

  // Card
  card: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginVertical: 10,
    width: width * 0.4,
  },
  cardTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  cardSubtitle: {
    color: '#B0C4DE',
    fontSize: 13,
  },
  cardCount: {
    color: '#00D4FF',
    fontSize: 22,
    fontWeight: '700',
  },

  // Dashboard layout
  scrollArea: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  // QR
  qrSection: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  qrButton: {
    backgroundColor: '#1E3A8A',
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 25,
    alignItems: 'center',
    justifyContent: 'center',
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
    justifyContent: 'center',
  },

  // Scanner
  scanner: {
    width: width * 0.85,
    height: height * 0.5,
    borderRadius: 15,
    overflow: 'hidden',
  },
  resultText: {
    color: 'white',
    marginTop: 15,
    fontSize: 16,
    fontWeight: '600',
  },
})
