import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Validation', 'Enter username and password');
      return;
    }

    Alert.alert('Login', 'Ready to connect with your API');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled">

        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>C5</Text>
          </View>

          <Text style={styles.appName}>Cloudy5</Text>
          <Text style={styles.tagline}>Welcome Back!</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Sign In</Text>
          <Text style={styles.description}>
            Enter your credentials to continue
          </Text>

          <Text style={styles.label}>Username</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter username"
            placeholderTextColor="#999"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter password"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}>
              <Text style={styles.showText}>
                {showPassword ? 'Hide' : 'Show'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}>

            <Text style={styles.loginText}>LOGIN</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              Alert.alert('Forgot Password', 'Coming soon')
            }>
            <Text style={styles.forgot}>
              Forgot Password?
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          © Cloudy5 | Deena Infotech Services
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  header: {
    backgroundColor: '#1565C0',
    alignItems: 'center',
    paddingTop: 55,
    paddingBottom: 65,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },
  logo: {
    width: 75,
    height: 75,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1565C0',
  },
  appName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
  },
  tagline: {
    color: '#E3F2FD',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 22,
    marginTop: -35,
    borderRadius: 20,
    padding: 25,
    elevation: 6,
  },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#222',
  },
  description: {
    color: '#888',
    marginBottom: 25,
    marginTop: 5,
  },
  label: {
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 20,
    color: '#222',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
  },
  passwordInput: {
    flex: 1,
    color: '#222',
  },
  showText: {
    color: '#1565C0',
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: '#1565C0',
    borderRadius: 10,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  loginText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  forgot: {
    color: '#1565C0',
    textAlign: 'center',
    marginTop: 20,
    fontWeight: '600',
  },
  footer: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    marginTop: 35,
    marginBottom: 20,
  },
});