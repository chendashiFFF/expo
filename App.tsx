import { StatusBar } from 'expo-status-bar';
import LottieView from 'lottie-react-native';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.loaderCard}>
        <LottieView
          autoPlay
          loop
          source={require('./assets/lottie/Sandy Loading.json')}
          style={styles.loader}
        />
        <Text style={styles.title}>Loading</Text>
        <Text style={styles.subtitle}>Sandy is warming things up for you.</Text>
      </View>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f1e6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  loaderCard: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
    borderRadius: 28,
    paddingHorizontal: 24,
    paddingVertical: 28,
    backgroundColor: '#fffaf2',
    shadowColor: '#ad8b55',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 6,
  },
  loader: {
    width: 220,
    height: 220,
  },
  title: {
    marginTop: 4,
    fontSize: 28,
    fontWeight: '700',
    color: '#4b3823',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: '#7a6243',
  },
});
