import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Alert } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, Calendar, Clock, MapPin, Car, CreditCard, Check, User, Stethoscope, Banknote, DollarSign } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BookingConfirmationScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  
  // Get service information from params or use defaults
  const serviceName = params.serviceName as string || t('oilChangeService');
  const servicePrice = params.servicePrice as string || 'RM 0';
  const serviceDescription = params.serviceDescription as string || t('oilChangeDesc');
  const serviceType = params.serviceType as string || 'standard';
  const serviceCategory = params.serviceCategory as string || 'automotive';
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
    },
    backButton: {
      marginRight: 16,
    },
    title: {
      ...typography.h3,
      color: colors.text,
    },
    content: {
      flex: 1,
      padding: 16,
    },
    section: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
    },
    sectionTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 12,
    },
    serviceInfo: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    serviceName: {
      ...typography.h4,
      color: colors.text,
      flex: 1,
      marginRight: 16,
    },
    servicePrice: {
      ...typography.h4,
      color: colors.primary,
    },
    serviceDescription: {
      ...typography.body2,
      color: colors.textSecondary,
      marginBottom: 8,
    },
    categoryBadge: {
      backgroundColor: colors.primaryLight,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      alignSelf: 'flex-start',
    },
    categoryText: {
      ...typography.caption,
      color: colors.primary,
      fontSize: 10,
    },
    dateTimeContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    dateTimeSection: {
      flex: 1,
      marginHorizontal: 4,
    },
    dateTimeButton: {
      backgroundColor: colors.background,
      borderRadius: 8,
      padding: 12,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },
    selectedDateTime: {
      backgroundColor: colors.primaryLight,
      borderColor: colors.primary,
    },
    dateTimeLabel: {
      ...typography.caption,
      color: colors.textSecondary,
      marginBottom: 4,
    },
    dateTimeText: {
      ...typography.subtitle1,
      color: colors.text,
    },
    selectedDateTimeText: {
      color: colors.primary,
    },
    locationInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    locationIcon: {
      marginRight: 8,
    },
    locationText: {
      ...typography.body2,
      color: colors.textSecondary,
      flex: 1,
    },
    vehicleInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    vehicleIcon: {
      marginRight: 8,
    },
    vehicleText: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    notesInput: {
      backgroundColor: colors.background,
      borderRadius: 8,
      padding: 12,
      height: 80,
      textAlignVertical: 'top',
      fontFamily: 'Inter-Regular',
      fontSize: 14,
      color: colors.text,
    },
    paymentMethod: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.background,
      borderRadius: 8,
      padding: 12,
    },
    paymentIcon: {
      marginRight: 12,
    },
    paymentText: {
      ...typography.body2,
      color: colors.text,
      flex: 1,
    },
    changePaymentText: {
      ...typography.button,
      color: colors.primary,
    },
    confirmButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      marginTop: 24,
    },
    confirmButtonText: {
      ...typography.button,
      color: 'white',
    },
    timeSlots: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    timeSlot: {
      width: '48%',
      backgroundColor: colors.background,
      borderRadius: 8,
      padding: 12,
      alignItems: 'center',
      marginBottom: 8,
      borderWidth: 1,
      borderColor: colors.border,
    },
    selectedTimeSlot: {
      backgroundColor: colors.primaryLight,
      borderColor: colors.primary,
    },
    timeSlotText: {
      ...typography.subtitle2,
      color: colors.text,
    },
    selectedTimeSlotText: {
      color: colors.primary,
    },
    serviceTypeInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    serviceTypeIcon: {
      marginRight: 8,
    },
    serviceTypeText: {
      ...typography.caption,
      color: colors.textSecondary,
    },
  });

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM'
  ];

  const getServiceIcon = () => {
    switch (serviceCategory) {
      case 'healthcare':
        return <Stethoscope size={16} color={colors.primary} />;
      case 'cash-delivery':
        return <Banknote size={16} color={colors.primary} />;
      case 'currency-exchange':
        return <DollarSign size={16} color={colors.primary} />;
      case 'dental':
        return <User size={16} color={colors.primary} />;
      default:
        return <Car size={16} color={colors.primary} />;
    }
  };

  const getCategoryDisplayName = () => {
    switch (serviceCategory) {
      case 'healthcare':
        return t('healthcare');
      case 'cash-delivery':
        return t('cashDelivery');
      case 'currency-exchange':
        return t('currencyExchange');
      case 'dental':
        return t('dental');
      case 'automotive':
        return 'Automotive';
      default:
        return 'Service';
    }
  };

  const getLocationText = () => {
    switch (serviceCategory) {
      case 'healthcare':
      case 'dental':
        return 'Home Visit / Clinic';
      case 'cash-delivery':
      case 'currency-exchange':
        return 'Delivery Address';
      default:
        return '123 Main Street, Anytown, CA 94123';
    }
  };

  const getVehicleText = () => {
    if (['healthcare', 'dental', 'cash-delivery', 'currency-exchange'].includes(serviceCategory)) {
      return 'N/A - Non-automotive service';
    }
    return '2019 Toyota Camry';
  };

  const handleConfirmBooking = () => {
    if (!selectedDate || !selectedTime) {
      Alert.alert('Missing Information', 'Please select both date and time for your booking.');
      return;
    }

    // Create booking object with all service details
    const bookingData = {
      serviceName,
      servicePrice,
      serviceDescription,
      serviceType,
      serviceCategory,
      selectedDate,
      selectedTime,
      notes,
      location: getLocationText(),
      vehicle: getVehicleText(),
    };

    // Here you would typically save to database
    console.log('Booking confirmed:', bookingData);
    
    // Navigate to bookings page
    router.push('/(tabs)/bookings');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>{t('confirmBooking')}</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('serviceDetails')}</Text>
          <View style={styles.serviceInfo}>
            <Text style={styles.serviceName}>{serviceName}</Text>
            <Text style={styles.servicePrice}>{servicePrice}</Text>
          </View>
          <Text style={styles.serviceDescription}>
            {serviceDescription}
          </Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{getCategoryDisplayName()}</Text>
          </View>
          <View style={styles.serviceTypeInfo}>
            {getServiceIcon()}
            <Text style={styles.serviceTypeText}>
              {serviceType.charAt(0).toUpperCase() + serviceType.slice(1)} Package
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('scheduleService')}</Text>
          
          <View style={styles.dateTimeContainer}>
            <View style={styles.dateTimeSection}>
              <Text style={styles.dateTimeLabel}>{t('selectDate')}</Text>
              <Pressable 
                style={[styles.dateTimeButton, selectedDate && styles.selectedDateTime]}
                onPress={() => setSelectedDate(t('today'))}
              >
                <Text style={[
                  styles.dateTimeText, 
                  selectedDate && styles.selectedDateTimeText
                ]}>
                  {selectedDate || t('selectDate')}
                </Text>
              </Pressable>
            </View>
            
            <View style={styles.dateTimeSection}>
              <Text style={styles.dateTimeLabel}>{t('selectTime')}</Text>
              <Pressable 
                style={[styles.dateTimeButton, selectedTime && styles.selectedDateTime]}
                onPress={() => setSelectedTime('2:00 PM')}
              >
                <Text style={[
                  styles.dateTimeText, 
                  selectedTime && styles.selectedDateTimeText
                ]}>
                  {selectedTime || t('selectTime')}
                </Text>
              </Pressable>
            </View>
          </View>
          
          <Text style={[styles.sectionTitle, { marginTop: 16, marginBottom: 8 }]}>{t('availableTimeSlots')}</Text>
          <View style={styles.timeSlots}>
            {timeSlots.map((time) => (
              <Pressable
                key={time}
                style={[
                  styles.timeSlot,
                  selectedTime === time && styles.selectedTimeSlot
                ]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={[
                  styles.timeSlotText,
                  selectedTime === time && styles.selectedTimeSlotText
                ]}>
                  {time}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('locationVehicle')}</Text>
          
          <View style={styles.locationInfo}>
            <MapPin size={20} color={colors.primary} style={styles.locationIcon} />
            <Text style={styles.locationText}>
              {getLocationText()}
            </Text>
          </View>
          
          <View style={styles.vehicleInfo}>
            {['healthcare', 'dental', 'cash-delivery', 'currency-exchange'].includes(serviceCategory) ? 
              getServiceIcon() : 
              <Car size={20} color={colors.primary} style={styles.vehicleIcon} />
            }
            <Text style={styles.vehicleText}>
              {getVehicleText()}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('specialInstructions')}</Text>
          <TextInput
            style={styles.notesInput}
            placeholder={t('specialInstructionsPlaceholder')}
            placeholderTextColor={colors.textTertiary}
            value={notes}
            onChangeText={setNotes}
            multiline
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('paymentMethod')}</Text>
          <View style={styles.paymentMethod}>
            <CreditCard size={20} color={colors.primary} style={styles.paymentIcon} />
            <Text style={styles.paymentText}>•••• •••• •••• 1234</Text>
            <Pressable>
              <Text style={styles.changePaymentText}>{t('change')}</Text>
            </Pressable>
          </View>
        </View>

        <Pressable 
          style={styles.confirmButton}
          onPress={handleConfirmBooking}
        >
          <Text style={styles.confirmButtonText}>{t('confirmBooking')}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}