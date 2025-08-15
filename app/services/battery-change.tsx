import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Car, Battery } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BatteryChangeScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedBattery, setSelectedBattery] = useState<string>('standard');
  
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

  const renderBatteryOption = (
    title: string, 
    subtitle: string,
    price: string, 
    details: string[], 
    value: string
  ) => (
    <Pressable 
      style={[
        styles.optionContainer, 
        selectedBattery === value && styles.selectedOption
      ]}
      onPress={() => setSelectedBattery(value)}
    >
      <View style={styles.optionHeader}>
        <View style={[
          styles.checkIcon, 
          selectedBattery === value && styles.selectedCheckIcon
        ]}>
          {selectedBattery === value && <Check size={16} color="white" />}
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
        source={{ uri: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Car Battery Replacement</Text>
        <Text style={styles.description}>
          Professional mobile battery replacement service. We come to your location with high-quality batteries 
          and install them on the spot. All batteries come with warranty and proper disposal of old battery.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            Car batteries typically last 3-5 years. Signs of a failing battery include slow engine crank, 
            dim lights, or dashboard warning lights.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Select Battery Type</Text>
        
        {renderBatteryOption(
          'Standard Lead-Acid Battery', 
          'Reliable performance for most vehicles',
          'RM 299', 
          [
            '24-month warranty coverage',
            'Professional installation included',
            'Old battery disposal included',
            'Basic performance testing'
          ],
          'standard'
        )}
        
        {renderBatteryOption(
          'Enhanced Flooded Battery', 
          'Improved durability and performance',
          'RM 399', 
          [
            '36-month warranty coverage',
            'Professional installation included',
            'Old battery disposal included',
            'Enhanced cold-weather performance',
            'Vibration resistance technology'
          ],
          'enhanced'
        )}
        
        {renderBatteryOption(
          'Premium AGM Battery', 
          'Advanced technology for luxury vehicles',
          'RM 599', 
          [
            '48-month warranty coverage',
            'Professional installation included',
            'Old battery disposal included',
            'Superior performance in extreme conditions',
            'Maintenance-free design',
            'Faster recharge capability'
          ],
          'premium'
        )}

        <Text style={styles.sectionTitle}>Service Details</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Schedule Service</Text>
              <Text style={styles.bookingOptionDescription}>
                Book a specific date and time
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.secondary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Emergency Service</Text>
              <Text style={styles.bookingOptionDescription}>
                Same-day service available
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Service Location</Text>
              <Text style={styles.bookingOptionDescription}>
                Home, office, or roadside assistance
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
            <Battery size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Battery Testing</Text>
              <Text style={styles.bookingOptionDescription}>
                Free battery health check included
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Battery Service</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}