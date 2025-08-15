import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Dumbbell, Heart, Activity } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FitnessInstructorScreen() {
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
    specialtiesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    specialtyItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    specialtyIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    specialtyTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
  });

  const renderFitnessPackage = (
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

  const specialties = [
    { id: '1', title: 'Strength Training', icon: <Dumbbell size={24} color={colors.primary} /> },
    { id: '2', title: 'HIIT Workouts', icon: <Activity size={24} color={colors.primary} /> },
    { id: '3', title: 'Weight Loss', icon: <Heart size={24} color={colors.primary} /> },
    { id: '4', title: 'Functional Fitness', icon: <Activity size={24} color={colors.primary} /> },
    { id: '5', title: 'Senior Fitness', icon: <Heart size={24} color={colors.primary} /> },
    { id: '6', title: 'Sports Conditioning', icon: <Dumbbell size={24} color={colors.primary} /> },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Fitness Instructor</Text>
        <Text style={styles.description}>
          Professional personal training services to help you achieve your fitness goals. 
          Our certified fitness instructors provide customized workout plans, expert guidance, 
          and motivation to improve your strength, endurance, and overall health.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All our fitness instructors are certified professionals with extensive experience in 
            personal training. We create personalized fitness programs based on your goals, 
            fitness level, and any health considerations.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Training Specialties</Text>
        
        <View style={styles.specialtiesContainer}>
          {specialties.map(specialty => (
            <View key={specialty.id} style={styles.specialtyItem}>
              <View style={styles.specialtyIcon}>
                {specialty.icon}
              </View>
              <Text style={styles.specialtyTitle}>{specialty.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Training Package</Text>
        
        {renderFitnessPackage(
          'Single Session', 
          'One-time personal training',
          'RM 149', 
          [
            '60-minute personal training session',
            'Fitness assessment',
            'Customized workout plan',
            'Form correction and guidance',
            'Post-workout nutrition advice',
            'Exercise recommendations',
            'Available at home or gym'
          ],
          'single'
        )}
        
        {renderFitnessPackage(
          'Standard Package', 
          '8 sessions per month',
          'RM 999', 
          [
            'Eight 60-minute training sessions',
            'Comprehensive fitness assessment',
            'Personalized workout program',
            'Nutrition guidance',
            'Progress tracking',
            'Body composition analysis',
            'Monthly program adjustments',
            'Exercise technique coaching',
            'Flexible scheduling'
          ],
          'standard',
          true
        )}
        
        {renderFitnessPackage(
          'Premium Package', 
          '12 sessions per month',
          'RM 1399', 
          [
            'Twelve 60-minute training sessions',
            'Advanced fitness assessment',
            'Customized workout and nutrition plan',
            'Weekly body composition analysis',
            'Detailed progress tracking',
            'Regular program optimization',
            'Meal planning assistance',
            'Recovery strategies',
            '24/7 messaging support',
            'Supplementation guidance',
            'Priority scheduling'
          ],
          'premium'
        )}

        <Text style={styles.sectionTitle}>Service Features</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Flexible Scheduling</Text>
              <Text style={styles.bookingOptionDescription}>
                Morning, evening, and weekend sessions
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Session Duration</Text>
              <Text style={styles.bookingOptionDescription}>
                60-minute focused training sessions
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Location Options</Text>
              <Text style={styles.bookingOptionDescription}>
                In-home, outdoor, or at your gym
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Dumbbell size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Equipment Provided</Text>
              <Text style={styles.bookingOptionDescription}>
                Basic fitness equipment available
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Heart size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Health Monitoring</Text>
              <Text style={styles.bookingOptionDescription}>
                Track vital metrics and progress
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Activity size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Customized Programs</Text>
              <Text style={styles.bookingOptionDescription}>
                Workouts tailored to your goals
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Fitness Instructor</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}