import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ScrollView, Alert } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { Mail, Lock, Eye, EyeOff, User, Building, ChevronLeft, Check } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type UserRole = 'consumer' | 'helper' | 'merchant';

export default function SignUpScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('consumer');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      backgroundColor: colors.card,
    },
    backButton: {
      marginRight: 16,
    },
    headerTitle: {
      ...typography.h3,
      color: colors.text,
    },
    content: {
      flex: 1,
      padding: 24,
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
    roleSelector: {
      marginBottom: 24,
    },
    roleSelectorTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 12,
    },
    roleOptions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    roleOption: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginHorizontal: 4,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: 'transparent',
    },
    selectedRole: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLight,
    },
    roleIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    selectedRoleIcon: {
      backgroundColor: colors.primary,
    },
    roleTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
      marginBottom: 4,
    },
    selectedRoleTitle: {
      color: colors.primary,
    },
    roleDescription: {
      ...typography.caption,
      color: colors.textSecondary,
      textAlign: 'center',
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
    signUpButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      height: 56,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 8,
    },
    disabledButton: {
      backgroundColor: colors.textTertiary,
    },
    signUpButtonText: {
      ...typography.button,
      color: 'white',
    },
    loginLink: {
      alignSelf: 'center',
      marginTop: 24,
    },
    loginLinkText: {
      ...typography.button,
      color: colors.primary,
    },
    termsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 16,
      marginBottom: 8,
    },
    checkbox: {
      width: 20,
      height: 20,
      borderRadius: 4,
      borderWidth: 2,
      borderColor: colors.border,
      marginRight: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkedBox: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    termsText: {
      ...typography.body2,
      color: colors.textSecondary,
      flex: 1,
    },
    termsLink: {
      color: colors.primary,
    },
  });

  const roleOptions = [
    {
      value: 'consumer' as UserRole,
      title: 'Consumer',
      description: 'Book services',
      icon: <User size={24} color={selectedRole === 'consumer' ? 'white' : colors.primary} />
    },
    {
      value: 'helper' as UserRole,
      title: 'Helper',
      description: 'Offer services as freelancer',
      icon: <User size={24} color={selectedRole === 'helper' ? 'white' : colors.primary} />
    },
    {
      value: 'merchant' as UserRole,
      title: 'Merchant',
      description: 'Company service provider',
      icon: <Building size={24} color={selectedRole === 'merchant' ? 'white' : colors.primary} />
    }
  ];

  const validateForm = () => {
    if (!email || !password || !fullName || !phoneNumber) {
      Alert.alert('Error', 'Please fill in all required fields');
      return false;
    }
    
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return false;
    }
    
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return false;
    }
    
    if (selectedRole === 'merchant' && !companyName) {
      Alert.alert('Error', 'Company name is required for merchants');
      return false;
    }
    
    if (!acceptedTerms) {
      Alert.alert('Error', 'Please accept the terms and conditions');
      return false;
    }
    
    return true;
  };

  const handleSignUp = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      // Here you would integrate with Supabase auth
      const userData = {
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            phone_number: phoneNumber,
            role: selectedRole,
            ...(selectedRole === 'merchant' && { company_name: companyName })
          }
        }
      };
      
      console.log('Creating user:', userData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert(
        'Success', 
        'Account created successfully! Welcome to GreatLife.',
        [
          {
            text: 'OK',
            onPress: () => {
              // Navigate based on role
              switch (selectedRole) {
                case 'helper':
                  router.replace('/helper/dashboard');
                  break;
                case 'merchant':
                  router.replace('/merchant/dashboard');
                  break;
                default:
                  router.replace('/(tabs)');
              }
            }
          }
        ]
      );
      
    } catch (error) {
      Alert.alert('Error', 'Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Create Account</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Join GreatLife</Text>
        <Text style={styles.subtitle}>Choose your account type and get started</Text>
        
        <View style={styles.roleSelector}>
          <Text style={styles.roleSelectorTitle}>I want to:</Text>
          <View style={styles.roleOptions}>
            {roleOptions.map((role) => (
              <Pressable
                key={role.value}
                style={[
                  styles.roleOption,
                  selectedRole === role.value && styles.selectedRole
                ]}
                onPress={() => setSelectedRole(role.value)}
              >
                <View style={[
                  styles.roleIcon,
                  selectedRole === role.value && styles.selectedRoleIcon
                ]}>
                  {role.icon}
                </View>
                <Text style={[
                  styles.roleTitle,
                  selectedRole === role.value && styles.selectedRoleTitle
                ]}>
                  {role.title}
                </Text>
                <Text style={styles.roleDescription}>{role.description}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <User size={20} color={colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor={colors.textTertiary}
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
            />
          </View>
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <User size={20} color={colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              placeholderTextColor={colors.textTertiary}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
            />
          </View>
        </View>
        
        {selectedRole === 'merchant' && (
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <Building size={20} color={colors.textSecondary} />
              <TextInput
                style={styles.input}
                placeholder="Company Name"
                placeholderTextColor={colors.textTertiary}
                value={companyName}
                onChangeText={setCompanyName}
                autoCapitalize="words"
              />
            </View>
          </View>
        )}
        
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
        
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Lock size={20} color={colors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              placeholderTextColor={colors.textTertiary}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
            />
            <Pressable
              style={styles.showPasswordButton}
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? (
                <EyeOff size={20} color={colors.textSecondary} />
              ) : (
                <Eye size={20} color={colors.textSecondary} />
              )}
            </Pressable>
          </View>
        </View>
        
        <View style={styles.termsContainer}>
          <Pressable
            style={[styles.checkbox, acceptedTerms && styles.checkedBox]}
            onPress={() => setAcceptedTerms(!acceptedTerms)}
          >
            {acceptedTerms && <Check size={14} color="white" />}
          </Pressable>
          <Text style={styles.termsText}>
            I agree to the{' '}
            <Text style={styles.termsLink}>Terms of Service</Text>
            {' '}and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </View>
        
        <Pressable 
          style={[
            styles.signUpButton,
            (!email || !password || !fullName || !phoneNumber || !acceptedTerms || isLoading) && styles.disabledButton
          ]}
          onPress={handleSignUp}
          disabled={!email || !password || !fullName || !phoneNumber || !acceptedTerms || isLoading}
        >
          <Text style={styles.signUpButtonText}>
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </Text>
        </Pressable>
        
        <Pressable 
          style={styles.loginLink}
          onPress={() => router.push('/auth')}
        >
          <Text style={styles.loginLinkText}>Already have an account? Sign In</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}