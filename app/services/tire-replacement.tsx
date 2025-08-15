import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Car, Gauge, Shield } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TireReplacementScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState<string>('standard');
  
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

  const renderTirePackage = (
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
          selectedPackage === value && styles.selectedOption
        ]}
        onPress={() => setSelectedPackage(value)}
      >
        <View style={styles.optionHeader}>
          <View style={[
            styles.checkIcon, 
            selectedPackage === value && styles.selectedCheckIcon
          ]}>
            {selectedPackage === value && <Check size={16} color="white" />}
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
        source={{ uri: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Tire Replacement Service</Text>
        <Text style={styles.description}>
          Professional tire installation and balancing service. We offer a wide selection of quality tires 
          from leading brands, with expert installation and proper balancing for optimal performance and safety.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            Replace tires when tread depth reaches 2/32" or if you notice uneven wear, cracks, or bulges. 
            We'll help you choose the right tires for your driving needs and budget.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Select Tire Package</Text>
        
        {renderTirePackage(
          'Economy Tire Package', 
          'Budget-friendly tire replacement',
          'RM 450', 
          [
            'Quality economy tires (set of 4)',
            'Professional tire mounting',
            'Wheel balancing',
            'Valve stem replacement',
            'Tire pressure optimization',
            'Old tire disposal',
            'Basic road hazard protection',
            'Estimated time: 90 minutes'
          ],
          'economy'
        )}
        
        {renderTirePackage(
          'Standard Tire Package', 
          'Mid-range performance tires',
          'RM 650', 
          [
            'Mid-range performance tires (set of 4)',
            'Professional mounting and balancing',
            'New valve stems and caps',
            'Wheel alignment check',
            'Tire pressure monitoring reset',
            'Old tire disposal and recycling',
            'Enhanced road hazard warranty',
            'Tire rotation schedule',
            'Performance optimization',
            'Estimated time: 2 hours'
          ],
          'standard',
          true
        )}
        
        {renderTirePackage(
          'Premium Tire Package', 
          'High-performance tire installation',
          'RM 950', 
          [
            'Premium high-performance tires (set of 4)',
            'Precision mounting and balancing',
            'Premium valve stems and TPMS service',
            'Complete wheel alignment',
            'Suspension inspection',
            'Tire pressure monitoring calibration',
            'Comprehensive road hazard warranty',
            'Lifetime tire rotation service',
            'Performance tuning and optimization',
            'Extended warranty coverage',
            'Priority service scheduling',
            'Estimated time: 2.5 hours'
          ],
          'premium'
        )}

        <Text style={styles.sectionTitle}>Service Details</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Schedule Installation</Text>
              <Text style={styles.bookingOptionDescription}>
                Book a convenient time for tire replacement
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.secondary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Same-Day Service</Text>
              <Text style={styles.bookingOptionDescription}>
                Available for most tire sizes
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Service Location</Text>
              <Text style={styles.bookingOptionDescription}>
                Professional tire installation facility
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Car size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Vehicle</Text>
              <Text style={styles.bookingOptionDescription}>
                2019 Toyota Camry
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Gauge size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Professional Balancing</Text>
              <Text style={styles.bookingOptionDescription}>
                Computerized wheel balancing equipment
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Shield size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Warranty Protection</Text>
              <Text style={styles.bookingOptionDescription}>
                Road hazard and workmanship warranty
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Tire Replacement</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}