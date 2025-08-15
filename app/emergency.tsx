import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { TriangleAlert as AlertTriangle, Phone, MapPin, X, Car } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EmergencyScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const router = useRouter();
  const [seconds, setSeconds] = useState(3);
  const [requesting, setRequesting] = useState(true);
  const [matched, setMatched] = useState(false);
  
  useEffect(() => {
    if (requesting && seconds > 0) {
      const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
      return () => clearTimeout(timer);
    } else if (requesting && seconds === 0) {
      setRequesting(false);
      setMatched(true);
    }
  }, [requesting, seconds]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.error,
    },
    content: {
      flex: 1,
      alignItems: 'center',
      padding: 24,
    },
    closeButton: {
      position: 'absolute',
      top: 50,
      right: 16,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10,
    },
    alertIcon: {
      marginBottom: 24,
      marginTop: 60,
    },
    title: {
      ...typography.h1,
      color: 'white',
      marginBottom: 16,
      textAlign: 'center',
    },
    description: {
      ...typography.subtitle1,
      color: 'rgba(255, 255, 255, 0.8)',
      textAlign: 'center',
      marginBottom: 32,
    },
    cancelButton: {
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      paddingVertical: 16,
      paddingHorizontal: 32,
      borderRadius: 12,
      marginTop: 'auto',
    },
    cancelButtonText: {
      ...typography.button,
      color: 'white',
    },
    countdownContainer: {
      width: 160,
      height: 160,
      borderRadius: 80,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 32,
    },
    countdownText: {
      ...typography.h1,
      fontSize: 48,
      color: 'white',
    },
    matchCard: {
      width: '100%',
      backgroundColor: colors.background,
      borderRadius: 16,
      padding: 24,
      alignItems: 'center',
      marginTop: 32,
    },
    providerName: {
      ...typography.h3,
      color: colors.text,
      marginTop: 16,
      marginBottom: 8,
    },
    providerInfo: {
      ...typography.body2,
      color: colors.textSecondary,
      marginBottom: 24,
      textAlign: 'center',
    },
    eta: {
      ...typography.h2,
      color: colors.primary,
      marginBottom: 8,
    },
    etaLabel: {
      ...typography.body2,
      color: colors.textSecondary,
      marginBottom: 24,
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: 48,
      backgroundColor: colors.primary,
      borderRadius: 24,
      marginBottom: 12,
    },
    actionButtonText: {
      ...typography.button,
      color: 'white',
      marginLeft: 8,
    },
    secondaryButton: {
      backgroundColor: 'transparent',
    },
    secondaryButtonText: {
      color: colors.primary,
    },
    providerImageContainer: {
      width: 80,
      height: 80,
      borderRadius: 40,
      overflow: 'hidden',
      backgroundColor: colors.card,
    },
    providerImage: {
      width: '100%',
      height: '100%',
    },
    helpTypeContainer: {
      backgroundColor: colors.background,
      width: '100%',
      borderRadius: 16,
      padding: 16,
      marginBottom: 32,
    },
    helpTypeTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 16,
      textAlign: 'center',
    },
    helpTypeButtons: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    helpTypeButton: {
      width: '48%',
      padding: 12,
      backgroundColor: colors.card,
      borderRadius: 8,
      alignItems: 'center',
      marginBottom: 12,
    },
    helpTypeButtonText: {
      ...typography.caption,
      color: colors.text,
      marginTop: 8,
    },
    selectedHelpType: {
      backgroundColor: colors.primaryLight,
    },
    selectedHelpTypeText: {
      color: colors.primary,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Pressable style={styles.closeButton} onPress={() => router.back()}>
        <X size={24} color="white" />
      </Pressable>

      <View style={styles.content}>
        <AlertTriangle size={64} color="white" style={styles.alertIcon} />
        
        <Text style={styles.title}>{t('emergencyAssistance')}</Text>
        
        {requesting ? (
          <>
            <Text style={styles.description}>
              {t('emergencyResponse')}
            </Text>
            
            <View style={styles.countdownContainer}>
              <Text style={styles.countdownText}>{seconds}</Text>
            </View>

            <View style={styles.helpTypeContainer}>
              <Text style={styles.helpTypeTitle}>{t('howCanWeHelp')}</Text>
              <View style={styles.helpTypeButtons}>
                <Pressable style={[styles.helpTypeButton, styles.selectedHelpType]}>
                  <Car size={24} color={colors.primary} />
                  <Text style={[styles.helpTypeButtonText, styles.selectedHelpTypeText]}>{t('emergencyJumpStart')}</Text>
                </Pressable>
                <Pressable style={styles.helpTypeButton}>
                  <AlertTriangle size={24} color={colors.text} />
                  <Text style={styles.helpTypeButtonText}>{t('tirePressureService')}</Text>
                </Pressable>
                <Pressable style={styles.helpTypeButton}>
                  <Phone size={24} color={colors.text} />
                  <Text style={styles.helpTypeButtonText}>{t('fuelDeliveryService')}</Text>
                </Pressable>
                <Pressable style={styles.helpTypeButton}>
                  <MapPin size={24} color={colors.text} />
                  <Text style={styles.helpTypeButtonText}>{t('emergency')}</Text>
                </Pressable>
              </View>
            </View>
            
            <Pressable 
              style={styles.cancelButton}
              onPress={() => router.back()}
            >
              <Text style={styles.cancelButtonText}>{t('cancelRequest')}</Text>
            </Pressable>
          </>
        ) : matched ? (
          <>
            <Text style={styles.description}>
              {t('helpIsOnTheWay')}. {t('stayInVehicle')}.
            </Text>
            
            <View style={styles.matchCard}>
              <View style={styles.providerImageContainer}>
                <Image 
                  source={{ uri: 'https://images.pexels.com/photos/8942991/pexels-photo-8942991.jpeg' }}
                  style={styles.providerImage}
                />
              </View>
              
              <Text style={styles.providerName}>Mike's Mobile Mechanics</Text>
              <Text style={styles.providerInfo}>{t('emergencyResponse')} • 4.9 ★</Text>
              
              <Text style={styles.eta}>12 {t('minutes')}</Text>
              <Text style={styles.etaLabel}>{t('estimatedTime')}</Text>
              
              <Pressable style={styles.actionButton}>
                <Phone size={20} color="white" />
                <Text style={styles.actionButtonText}>{t('callProvider')}</Text>
              </Pressable>
              
              <Pressable style={[styles.actionButton, styles.secondaryButton]}>
                <Text style={[styles.actionButtonText, styles.secondaryButtonText]}>
                  {t('cancelRequest')}
                </Text>
              </Pressable>
            </View>
          </>
        ) : (
          <Text style={styles.description}>
            {t('emergencyRequest')} {t('cancel')}.
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}