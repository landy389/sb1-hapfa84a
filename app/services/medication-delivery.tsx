import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, TextInput } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Pill, Shield, Truck } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MedicationDeliveryScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedService, setSelectedService] = useState<string>('prescription');
  const [prescriptionNumber, setPrescriptionNumber] = useState<string>('');
  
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
    optionContainer: {
      backgroundColor: colors.card,
      borderRadius: 12,
      marginBottom: 16,
      borderWidth: 2,
      borderColor: 'transparent',
    },
    selectedOption: {
      borderColor: colors.primary,
    },
    popularBadge: {
      position: 'absolute',
      top: -8,
      right: 16,
      backgroundColor: colors.secondary,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      zIndex: 1,
    },
    popularText: {
      ...typography.caption,
      color: 'white',
      fontSize: 10,
    },
    optionHeader: {
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
    },
    checkIcon: {
      width: 24,
      height: 24,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
      borderWidth: 1,
      borderColor: colors.border,
    },
    selectedCheckIcon: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    optionContent: {
      flex: 1,
    },
    optionTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 2,
    },
    optionSubtitle: {
      ...typography.caption,
      color: colors.textSecondary,
      marginBottom: 4,
    },
    optionPrice: {
      ...typography.h3,
      color: colors.primary,
    },
    optionDetails: {
      paddingHorizontal: 16,
      paddingBottom: 16,
      paddingTop: 8,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    detailItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    detailIcon: {
      marginRight: 8,
    },
    detailText: {
      ...typography.body2,
      color: colors.textSecondary,
      flex: 1,
    },
    prescriptionContainer: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
    },
    prescriptionLabel: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 8,
    },
    prescriptionInput: {
      height: 48,
      backgroundColor: colors.background,
      borderRadius: 8,
      paddingHorizontal: 16,
      fontFamily: 'Inter-Regular',
      fontSize: 16,
      color: colors.text,
      marginBottom: 8,
    },
    prescriptionNote: {
      ...typography.caption,
      color: colors.textSecondary,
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
  });

  const renderMedicationService = (
    title: string, 
    subtitle: string,
    price: string, 
    details: string[], 
    value: string,
    isPopular?: boolean
  ) => (
    <View style={{ position: 'relative' }}>
      {isPopular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularText}>MOST POPULAR</Text>
        </View>
      )}
      <Pressable 
        style={[
          styles.optionContainer, 
          selectedService === value && styles.selectedOption
        ]}
        onPress={() => setSelectedService(value)}
      >
        <View style={styles.optionHeader}>
          <View style={[
            styles.checkIcon, 
            selectedService === value && styles.selectedCheckIcon
          ]}>
            {selectedService === value && <Check size={16} color="white" />}
          </View>
          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>{title}</Text>
            <Text style={styles.optionSubtitle}>{subtitle}</Text>
            <Text style={styles.optionPrice}>{price}</Text>
          </View>
        </View>
        
        <View style={styles.optionDetails}>
          {details.map((detail, index) => (
            <View key={index} style={styles.detailItem}>
              <Check size={16} color={colors.success} style={styles.detailIcon} />
              <Text style={styles.detailText}>{detail}</Text>
            </View>
          ))}
        </View>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Medication Delivery</Text>
        <Text style={styles.description}>
          Fast and secure delivery of prescription and over-the-counter medications. 
          Our licensed pharmacists ensure proper handling and timely delivery of your medications.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All medications are stored in temperature-controlled environments and delivered 
            by certified pharmacy technicians. Valid prescription required for prescription drugs.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Select Delivery Service</Text>
        
        {renderMedicationService(
          'Prescription Delivery', 
          'Delivery of prescription medications',
          'RM 49', 
          [
            'Prescription medication delivery',
            'Licensed pharmacist verification',
            'Temperature-controlled transport',
            'Secure packaging',
            'ID verification upon delivery',
            'Insurance billing assistance',
            'Delivery within 2-4 hours'
          ],
          'prescription',
          true
        )}
        
        {renderMedicationService(
          'Over-the-Counter Delivery', 
          'Non-prescription medication delivery',
          'RM 29', 
          [
            'OTC medication delivery',
            'Health and wellness products',
            'Vitamins and supplements',
            'First aid supplies',
            'Personal care items',
            'Same-day delivery',
            'No prescription required'
          ],
          'otc'
        )}
        
        {renderMedicationService(
          'Emergency Medication', 
          'Urgent medication delivery service',
          'RM 99', 
          [
            'Emergency prescription delivery',
            'Priority processing',
            'Express delivery within 1 hour',
            'After-hours service available',
            'Emergency contact notification',
            'Pharmacist consultation',
            'Available 24/7'
          ],
          'emergency'
        )}

        <View style={styles.prescriptionContainer}>
          <Text style={styles.prescriptionLabel}>Prescription Information</Text>
          <TextInput
            style={styles.prescriptionInput}
            placeholder="Enter prescription number or upload photo"
            placeholderTextColor={colors.textTertiary}
            value={prescriptionNumber}
            onChangeText={setPrescriptionNumber}
          />
          <Text style={styles.prescriptionNote}>
            You can enter your prescription number or upload a photo of your prescription
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Service Features</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Scheduled Delivery</Text>
              <Text style={styles.bookingOptionDescription}>
                Choose your preferred delivery time
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.secondary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Same-Day Service</Text>
              <Text style={styles.bookingOptionDescription}>
                Fast delivery within hours
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Home Delivery</Text>
              <Text style={styles.bookingOptionDescription}>
                Direct delivery to your doorstep
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Pill size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Licensed Pharmacy</Text>
              <Text style={styles.bookingOptionDescription}>
                Certified pharmacists and technicians
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Shield size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Secure Handling</Text>
              <Text style={styles.bookingOptionDescription}>
                Temperature-controlled and secure transport
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Truck size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Real-Time Tracking</Text>
              <Text style={styles.bookingOptionDescription}>
                Track your delivery in real-time
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Request Medication Delivery</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}