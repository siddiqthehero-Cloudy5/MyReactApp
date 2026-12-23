import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.logo}>
        <Text style={styles.logoText}>C5</Text>
      </View>

      <Text style={styles.title}>Cloudy5</Text>

      <Text style={styles.subtitle}>
        Smart Management System
      </Text>

      <ActivityIndicator
        size="large"
        color="#FFFFFF"
        style={styles.loader}
      />

      <Text style={styles.footer}>
        Powered by Deena Infotech Services
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1565C0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#1565C0',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#E3F2FD',
    marginTop: 8,
  },
  loader: {
    marginTop: 50,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    color: '#FFFFFF',
    fontSize: 12,
  },
});

