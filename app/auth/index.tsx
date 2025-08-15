import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Image, Alert } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AuthScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      padding: 24,
      justifyContent: 'center',
    },
    logoContainer: {
      alignItems: 'center',
      marginBottom: 48,
    },
    logo: {
      width: 120,
      height: 120,
      borderRadius: 60,
      marginBottom: 16,
    },
    appName: {
      ...typography.h2,
      color: colors.text,
      marginBottom: 8,
    },
    tagline: {
      ...typography.body2,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    title: {
      ...typography.h2,
      color: colors.text,
      textAlign: 'center',
      marginBottom: 8,
    },
    subtitle: {
      ...typography.body2,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: 32,
    },
    inputContainer: {
      marginBottom: 16,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 12,
      paddingHorizontal: 16,
      height: 56,
    },
    input: {
      flex: 1,
      marginLeft: 12,
      fontFamily: 'Inter-Regular',
      fontSize: 16,
      color: colors.text,
    },
    showPasswordButton: {
      padding: 8,
    },
    forgotPassword: {
      alignSelf: 'flex-end',
      marginTop: 8,
      marginBottom: 24,
    },
    forgotPasswordText: {
      ...typography.button,
      color: colors.primary,
    },
    loginButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      height: 56,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 16,
    },
    disabledButton: {
      backgroundColor: colors.textTertiary,
    },
    loginButtonText: {
      ...typography.button,
      color: 'white',
    },
    divider: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 24,
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: colors.border,
    },
    dividerText: {
      ...typography.caption,
      color: colors.textSecondary,
      marginHorizontal: 16,
    },
    signupButton: {
      height: 56,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.primary,
    },
    signupButtonText: {
      ...typography.button,
      color: colors.primary,
    },
    demoSection: {
      marginTop: 32,
      padding: 16,
      backgroundColor: colors.card,
      borderRadius: 12,
    },
    demoTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 12,
      textAlign: 'center',
    },
    demoAccounts: {
      marginBottom: 16,
    },
    demoAccount: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 8,
      paddingHorizontal: 12,
      backgroundColor: colors.background,
      borderRadius: 8,
      marginBottom: 8,
    },
    demoAccountInfo: {
      flex: 1,
    },
    demoAccountType: {
      ...typography.subtitle2,
      color: colors.text,
    },
    demoAccountEmail: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    demoLoginButton: {
      backgroundColor: colors.primaryLight,
      paddingVertical: 6,
      paddingHorizontal: 12,
      borderRadius: 6,
    },
    demoLoginText: {
      ...typography.button,
      color: colors.primary,
      fontSize: 12,
    },
  });

  const demoAccounts = [
    { type: 'Consumer', email: 'consumer@demo.com', password: 'demo123', role: 'consumer' },
    { type: 'Helper', email: 'helper@demo.com', password: 'demo123', role: 'helper' },
    { type: 'Merchant', email: 'merchant@demo.com', password: 'demo123', role: 'merchant' },
  ];

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Demo role detection based on email
      let userRole = 'consumer';
      if (email.includes('helper') || email.includes('freelancer')) {
        userRole = 'helper';
      } else if (email.includes('merchant') || email.includes('company')) {
        userRole = 'merchant';
      }
      
      // Navigate based on role
      switch (userRole) {
        case 'helper':
          router.replace('/helper/dashboard');
          break;
        case 'merchant':
          router.replace('/merchant/dashboard');
          break;
        default:
          router.replace('/(tabs)');
      }
      
    } catch (error) {
      Alert.alert('Error', 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (account: any) => {
    setEmail(account.email);
    setPassword(account.password);
    
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      switch (account.role) {
        case 'helper':
          router.replace('/helper/dashboard');
          break;
        case 'merchant':
          router.replace('/merchant/dashboard');
          break;
        default:
          router.replace('/(tabs)');
      }
      
    } catch (error) {
      Alert.alert('Error', 'Demo login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Image
            source={{ uri: 'https://images.pexels.com/photos/2882234/pexels-photo-2882234.jpeg' }}
            style={styles.logo}
          />
          <Text style={styles.appName}>GreatLife</Text>
          <Text style={styles.tagline}>Your life, simplified</Text>
        </View>
        
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>
        
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Mail size={20} color={colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={colors.textTertiary}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>
        </View>
        
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Lock size={20} color={colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={colors.textTertiary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <Pressable
              style={styles.showPasswordButton}
              onPress={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={20} color={colors.textSecondary} />
              ) : (
                <Eye size={20} color={colors.textSecondary} />
              )}
            </Pressable>
          </View>
        </View>
        
        <Pressable style={styles.forgotPassword}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </Pressable>
        
        <Pressable 
          style={[
            styles.loginButton,
            (!email || !password || isLoading) && styles.disabledButton
          ]}
          onPress={handleLogin}
          disabled={!email || !password || isLoading}
        >
          <Text style={styles.loginButtonText}>
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Text>
        </Pressable>
        
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>
        
        <Pressable 
          style={styles.signupButton} 
          onPress={() => router.push('/auth/signup')}
        >
          <Text style={styles.signupButtonText}>Create Account</Text>
        </Pressable>

        <View style={styles.demoSection}>
          <Text style={styles.demoTitle}>Try Demo Accounts</Text>
          <View style={styles.demoAccounts}>
            {demoAccounts.map((account, index) => (
              <View key={index} style={styles.demoAccount}>
                <View style={styles.demoAccountInfo}>
                  <Text style={styles.demoAccountType}>{account.type}</Text>
                  <Text style={styles.demoAccountEmail}>{account.email}</Text>
                </View>
                <Pressable 
                  style={styles.demoLoginButton}
                  onPress={() => handleDemoLogin(account)}
                  disabled={isLoading}
                >
                  <Text style={styles.demoLoginText}>Try Now</Text>
                </Pressable>
              </View>
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}