import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Truck, TriangleAlert as AlertTriangle, Heart } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AmbulanceScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedService, setSelectedService] = useState<string>('emergency');
  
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

  const renderAmbulanceService = (
    title: string, 
    subtitle: string,
    price: string, 
    details: string[], 
    value: string
  ) => (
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
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Ambulance Service</Text>
        <Text style={styles.description}>
          Professional emergency medical transportation service. Our ambulances are equipped 
          with advanced life support equipment and staffed by certified paramedics.
        </Text>

        <View style={styles.emergencyContainer}>
          <AlertTriangle size={20} color={colors.error} style={styles.emergencyIcon} />
          <Text style={styles.emergencyText}>
            For life-threatening emergencies, call 999 immediately. This service is for non-critical medical transport.
          </Text>
        </View>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All ambulances are equipped with oxygen, defibrillators, and emergency medications. 
            Paramedics are certified in advanced life support.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Select Service Type</Text>
        
        {renderAmbulanceService(
          'Emergency Transport', 
          'Urgent medical transportation',
          'RM 499', 
          [
            'Advanced life support ambulance',
            'Certified paramedic team',
            'Emergency medical equipment',
            'Hospital coordination',
            'Real-time monitoring',
            'Family notification service',
            'Response time: 8-15 minutes'
          ],
          'emergency'
        )}
        
        {renderAmbulanceService(
          'Non-Emergency Transport', 
          'Scheduled medical transportation',
          'RM 299', 
          [
            'Basic life support ambulance',
            'Trained medical technician',
            'Patient monitoring equipment',
            'Wheelchair accessibility',
            'Scheduled pickup and delivery',
            'Insurance coordination',
            'Comfortable patient transport'
          ],
          'non-emergency'
        )}
        
        {renderAmbulanceService(
          'Inter-Hospital Transfer', 
          'Hospital to hospital patient transfer',
          'RM 399', 
          [
            'Specialized transport ambulance',
            'Critical care paramedic',
            'Advanced monitoring equipment',
            'Medical record transfer',
            'Specialist coordination',
            'Continuous care during transport',
            'Direct hospital admission'
          ],
          'inter-hospital'
        )}

        <Text style={styles.sectionTitle}>Service Details</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.error} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>24/7 Availability</Text>
              <Text style={styles.bookingOptionDescription}>
                Emergency services available around the clock
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>GPS Tracking</Text>
              <Text style={styles.bookingOptionDescription}>
                Real-time ambulance location tracking
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Truck size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Modern Fleet</Text>
              <Text style={styles.bookingOptionDescription}>
                State-of-the-art ambulances with latest equipment
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Heart size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Life Support</Text>
              <Text style={styles.bookingOptionDescription}>
                Advanced cardiac and respiratory support
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.emergencyButton}
          onPress={() => router.push('/emergency')}
        >
          <Text style={styles.emergencyButtonText}>EMERGENCY REQUEST</Text>
        </Pressable>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Schedule Ambulance</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}