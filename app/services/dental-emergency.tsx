import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, TriangleAlert as AlertTriangle, Zap, Phone } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DentalEmergencyScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    headerImage: {
      width: '100%',
      height: 220,
    },
    backButton: {
      position: 'absolute',
      top: 50,
      left: 16,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10,
    },
    content: {
      marginTop: -24,
      backgroundColor: colors.background,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingHorizontal: 16,
      paddingTop: 24,
      flex: 1,
    },
    title: {
      ...typography.h2,
      color: colors.text,
      marginBottom: 8,
    },
    description: {
      ...typography.body2,
      color: colors.textSecondary,
      marginBottom: 24,
      lineHeight: 22,
    },
    sectionTitle: {
      ...typography.h4,
      color: colors.text,
      marginBottom: 16,
    },
    emergencyContainer: {
      backgroundColor: colors.error + '20',
      padding: 16,
      borderRadius: 12,
      marginBottom: 24,
      flexDirection: 'row',
      alignItems: 'center',
      borderLeftWidth: 4,
      borderLeftColor: colors.error,
    },
    emergencyIcon: {
      marginRight: 12,
    },
    emergencyText: {
      ...typography.body2,
      color: colors.error,
      flex: 1,
      fontWeight: '600',
    },
    serviceCard: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
    },
    serviceHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    serviceIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    serviceInfo: {
      flex: 1,
    },
    serviceTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
    },
    servicePrice: {
      ...typography.h3,
      color: colors.primary,
    },
    featureList: {
      marginTop: 8,
    },
    featureItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    featureIcon: {
      marginRight: 8,
    },
    featureText: {
      ...typography.body2,
      color: colors.textSecondary,
      flex: 1,
    },
    infoContainer: {
      backgroundColor: colors.primaryLight,
      padding: 16,
      borderRadius: 12,
      marginBottom: 24,
      flexDirection: 'row',
      alignItems: 'center',
    },
    infoIcon: {
      marginRight: 12,
    },
    infoText: {
      ...typography.body2,
      color: colors.primary,
      flex: 1,
    },
    bookingOptionsContainer: {
      marginBottom: 24,
    },
    bookingOption: {
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 12,
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    bookingOptionContent: {
      flex: 1,
      marginLeft: 12,
    },
    bookingOptionTitle: {
      ...typography.subtitle1,
      color: colors.text,
    },
    bookingOptionDescription: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    bookButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      marginBottom: 32,
    },
    bookButtonText: {
      ...typography.button,
      color: 'white',
    },
    emergencyButton: {
      backgroundColor: colors.error,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      marginBottom: 16,
    },
    emergencyButtonText: {
      ...typography.button,
      color: 'white',
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Emergency Dental Care</Text>
        <Text style={styles.description}>
          24/7 emergency dental care for urgent dental problems. Our emergency dentists provide 
          immediate pain relief and treatment for dental emergencies and trauma.
        </Text>

        <View style={styles.emergencyContainer}>
          <AlertTriangle size={20} color={colors.error} style={styles.emergencyIcon} />
          <Text style={styles.emergencyText}>
            Emergency dental care available 24/7. Call immediately for severe pain or trauma.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Emergency Services</Text>
        
        <View style={styles.serviceCard}>
          <View style={styles.serviceHeader}>
            <View style={styles.serviceIcon}>
              <AlertTriangle size={24} color={colors.primary} />
            </View>
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTitle}>Emergency Dental Treatment</Text>
              <Text style={styles.servicePrice}>RM 599</Text>
            </View>
          </View>
          
          <View style={styles.featureList}>
            <View style={styles.featureItem}>
              <Check size={16} color={colors.success} style={styles.featureIcon} />
              <Text style={styles.featureText}>Immediate pain relief treatment</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={16} color={colors.success} style={styles.featureIcon} />
              <Text style={styles.featureText}>Emergency dental examination</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={16} color={colors.success} style={styles.featureIcon} />
              <Text style={styles.featureText}>Trauma and injury assessment</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={16} color={colors.success} style={styles.featureIcon} />
              <Text style={styles.featureText}>Temporary restorations</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={16} color={colors.success} style={styles.featureIcon} />
              <Text style={styles.featureText}>Emergency prescriptions</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={16} color={colors.success} style={styles.featureIcon} />
              <Text style={styles.featureText}>Follow-up care coordination</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={16} color={colors.success} style={styles.featureIcon} />
              <Text style={styles.featureText}>Available 24/7 including holidays</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            Common dental emergencies include severe toothache, broken teeth, knocked-out teeth, 
            lost fillings, and dental trauma. Immediate treatment can save teeth and prevent complications.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Service Details</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.error} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>24/7 Availability</Text>
              <Text style={styles.bookingOptionDescription}>
                Emergency dental care around the clock
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Zap size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Immediate Relief</Text>
              <Text style={styles.bookingOptionDescription}>
                Fast pain management and treatment
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Emergency Clinic</Text>
              <Text style={styles.bookingOptionDescription}>
                Fully equipped emergency dental facility
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Phone size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Emergency Hotline</Text>
              <Text style={styles.bookingOptionDescription}>
                Direct line to emergency dentist
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.emergencyButton}
          onPress={() => router.push('/emergency')}
        >
          <Text style={styles.emergencyButtonText}>EMERGENCY CALL</Text>
        </Pressable>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Schedule Emergency Appointment</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}