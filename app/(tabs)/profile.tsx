import React from 'react';
import { View, Text, StyleSheet, Image, Pressable, ScrollView } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, CreditCard, MapPin, Bell, Shield, Settings, CircleHelp as HelpCircle, LogOut, ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const { colors } = useTheme();
  const router = useRouter();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      alignItems: 'center',
      paddingVertical: 24,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    avatarContainer: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: colors.card,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 16,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
    },
    name: {
      ...typography.h3,
      color: colors.text,
      marginBottom: 4,
    },
    email: {
      ...typography.body2,
      color: colors.textSecondary,
      marginBottom: 12,
    },
    editButton: {
      paddingHorizontal: 16,
      paddingVertical: 6,
      borderRadius: 16,
      backgroundColor: colors.primaryLight,
    },
    editButtonText: {
      ...typography.button,
      color: colors.primary,
    },
    section: {
      marginVertical: 8,
      paddingHorizontal: 16,
    },
    sectionTitle: {
      ...typography.subtitle2,
      color: colors.textSecondary,
      marginVertical: 16,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    lastMenuItem: {
      borderBottomWidth: 0,
    },
    menuIcon: {
      marginRight: 16,
      width: 24,
      alignItems: 'center',
    },
    menuContent: {
      flex: 1,
    },
    menuTitle: {
      ...typography.subtitle1,
      color: colors.text,
    },
    menuDescription: {
      ...typography.caption,
      color: colors.textSecondary,
      marginTop: 2,
    },
    rightIcon: {
      marginLeft: 8,
    },
    logoutButton: {
      marginTop: 24,
      paddingVertical: 16,
      borderRadius: 12,
      backgroundColor: colors.card,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    logoutText: {
      ...typography.button,
      color: colors.error,
      marginLeft: 8,
    },
    versionText: {
      ...typography.caption,
      color: colors.textTertiary,
      textAlign: 'center',
      marginTop: 24,
      marginBottom: 16,
    },
  });

  const renderMenuItem = (
    icon: React.ReactNode,
    title: string,
    description?: string,
    onPress?: () => void,
    isLast?: boolean
  ) => (
    <Pressable
      style={[styles.menuItem, isLast && styles.lastMenuItem]}
      onPress={onPress}
    >
      <View style={styles.menuIcon}>{icon}</View>
      <View style={styles.menuContent}>
        <Text style={styles.menuTitle}>{title}</Text>
        {description && <Text style={styles.menuDescription}>{description}</Text>}
      </View>
      <ChevronRight size={20} color={colors.textSecondary} style={styles.rightIcon} />
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg' }}
              style={styles.avatar}
            />
          </View>
          <Text style={styles.name}>Alex Johnson</Text>
          <Text style={styles.email}>alex.johnson@example.com</Text>
          <Pressable 
            style={styles.editButton}
            onPress={() => router.push('/profile/edit')}
          >
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          {renderMenuItem(
            <User size={20} color={colors.primary} />,
            'Personal Information',
            'Name, email, phone',
            () => router.push('/profile/personal-info')
          )}
          {renderMenuItem(
            <CreditCard size={20} color={colors.primary} />,
            'Payment Methods',
            'Credit cards, payment history',
            () => router.push('/profile/payment')
          )}
          {renderMenuItem(
            <MapPin size={20} color={colors.primary} />,
            'Saved Addresses',
            'Home, work, and saved locations',
            () => router.push('/profile/addresses'),
            true
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          {renderMenuItem(
            <Bell size={20} color={colors.primary} />,
            'Notifications',
            'Push, email, and SMS preferences',
            () => router.push('/profile/notifications')
          )}
          {renderMenuItem(
            <Shield size={20} color={colors.primary} />,
            'Privacy & Security',
            'Password, 2FA, data settings',
            () => router.push('/profile/privacy'),
            true
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          {renderMenuItem(
            <HelpCircle size={20} color={colors.primary} />,
            'Help Center',
            'FAQs and customer support',
            () => router.push('/profile/help')
          )}
          {renderMenuItem(
            <Settings size={20} color={colors.primary} />,
            'App Settings',
            'Theme, language, accessibility',
            () => router.push('/profile/settings'),
            true
          )}
        </View>

        <View style={styles.section}>
          <Pressable style={styles.logoutButton} onPress={() => router.push('/auth')}>
            <LogOut size={20} color={colors.error} />
            <Text style={styles.logoutText}>Log Out</Text>
          </Pressable>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}