import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Heart, User, Activity } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MassageScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState<string>('swedish');
  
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
    benefitsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    benefitItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    benefitIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    benefitTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
  });

  const renderMassagePackage = (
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

  const benefits = [
    { id: '1', title: 'Stress Relief', icon: <Heart size={24} color={colors.primary} /> },
    { id: '2', title: 'Pain Reduction', icon: <Activity size={24} color={colors.primary} /> },
    { id: '3', title: 'Improved Circulation', icon: <Activity size={24} color={colors.primary} /> },
    { id: '4', title: 'Better Sleep', icon: <Heart size={24} color={colors.primary} /> },
    { id: '5', title: 'Increased Energy', icon: <Activity size={24} color={colors.primary} /> },
    { id: '6', title: 'Mental Clarity', icon: <Heart size={24} color={colors.primary} /> },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/3865557/pexels-photo-3865557.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Massage Therapy</Text>
        <Text style={styles.description}>
          Relax and rejuvenate with our professional massage therapy services. Our licensed 
          massage therapists provide customized treatments to reduce stress, alleviate pain, 
          and promote overall wellness.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All our massage therapists are licensed professionals with extensive training in 
            various massage techniques. Each session is tailored to address your specific 
            needs and preferences.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Benefits</Text>
        
        <View style={styles.benefitsContainer}>
          {benefits.map(benefit => (
            <View key={benefit.id} style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                {benefit.icon}
              </View>
              <Text style={styles.benefitTitle}>{benefit.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Massage Type</Text>
        
        {renderMassagePackage(
          'Swedish Massage', 
          'Gentle relaxation massage',
          'RM 199', 
          [
            'Full-body relaxation massage',
            'Light to medium pressure',
            'Long, flowing strokes',
            'Improves circulation',
            'Reduces stress and tension',
            'Enhances overall relaxation',
            'Duration: 60 minutes'
          ],
          'swedish',
          true
        )}
        
        {renderMassagePackage(
          'Deep Tissue Massage', 
          'Therapeutic pressure massage',
          'RM 249', 
          [
            'Targeted deep muscle therapy',
            'Medium to firm pressure',
            'Focuses on problem areas',
            'Releases chronic muscle tension',
            'Breaks down adhesions',
            'Improves range of motion',
            'Relieves persistent pain',
            'Duration: 60 minutes'
          ],
          'deep-tissue'
        )}
        
        {renderMassagePackage(
          'Aromatherapy Massage', 
          'Essential oil enhanced massage',
          'RM 229', 
          [
            'Swedish massage techniques',
            'Custom essential oil blend',
            'Enhances relaxation benefits',
            'Therapeutic aromatherapy',
            'Balances mind and body',
            'Improves mood and well-being',
            'Personalized oil selection',
            'Duration: 75 minutes'
          ],
          'aromatherapy'
        )}

        <Text style={styles.sectionTitle}>Service Features</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Flexible Scheduling</Text>
              <Text style={styles.bookingOptionDescription}>
                Appointments available 7 days a week
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Session Duration</Text>
              <Text style={styles.bookingOptionDescription}>
                60-90 minutes of dedicated therapy
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Tranquil Environment</Text>
              <Text style={styles.bookingOptionDescription}>
                Peaceful, relaxing treatment rooms
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Heart size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Premium Products</Text>
              <Text style={styles.bookingOptionDescription}>
                High-quality oils and lotions
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <User size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Licensed Therapists</Text>
              <Text style={styles.bookingOptionDescription}>
                Certified massage professionals
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Activity size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Personalized Pressure</Text>
              <Text style={styles.bookingOptionDescription}>
                Tailored to your comfort level
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Massage</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}