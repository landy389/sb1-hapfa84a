import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Users, Shield, Award } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MartialArtsScreen() {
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
    stylesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    styleItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    styleIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    styleTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
  });

  const renderMartialArtsPackage = (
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

  const martialArtsStyles = [
    { id: '1', title: 'Karate', icon: <Shield size={24} color={colors.primary} /> },
    { id: '2', title: 'Taekwondo', icon: <Shield size={24} color={colors.primary} /> },
    { id: '3', title: 'Brazilian Jiu-Jitsu', icon: <Shield size={24} color={colors.primary} /> },
    { id: '4', title: 'Muay Thai', icon: <Shield size={24} color={colors.primary} /> },
    { id: '5', title: 'Kung Fu', icon: <Shield size={24} color={colors.primary} /> },
    { id: '6', title: 'Krav Maga', icon: <Shield size={24} color={colors.primary} /> },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/7045384/pexels-photo-7045384.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Martial Arts Training</Text>
        <Text style={styles.description}>
          Learn self-defense, discipline, and physical fitness through martial arts training. 
          Our experienced instructors teach traditional and modern martial arts styles for 
          students of all ages and skill levels.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All our martial arts instructors are certified black belts with years of teaching experience. 
            Training focuses on technique, discipline, respect, and practical self-defense skills.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Martial Arts Styles</Text>
        
        <View style={styles.stylesContainer}>
          {martialArtsStyles.map(style => (
            <View key={style.id} style={styles.styleItem}>
              <View style={styles.styleIcon}>
                {style.icon}
              </View>
              <Text style={styles.styleTitle}>{style.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Training Package</Text>
        
        {renderMartialArtsPackage(
          'Trial Package', 
          'Introduction to martial arts',
          'RM 149', 
          [
            'Three 60-minute classes',
            'Basic techniques introduction',
            'Uniform included',
            'Fundamentals training',
            'No prior experience needed',
            'All ages welcome',
            'Flexible scheduling'
          ],
          'trial'
        )}
        
        {renderMartialArtsPackage(
          'Standard Membership', 
          'Regular martial arts training',
          'RM 299/month', 
          [
            'Eight classes per month',
            'Comprehensive technique training',
            'Belt progression system',
            'Uniform included',
            'Sparring sessions',
            'Physical conditioning',
            'Philosophy and discipline training',
            'Access to open practice times'
          ],
          'standard',
          true
        )}
        
        {renderMartialArtsPackage(
          'Elite Membership', 
          'Advanced martial arts development',
          'RM 499/month', 
          [
            'Unlimited classes',
            'Advanced technique training',
            'Accelerated belt progression',
            'Premium uniform included',
            'Competition preparation',
            'Advanced sparring sessions',
            'Specialized conditioning',
            'Private coaching sessions',
            'Tournament entry fees included',
            'Specialized weapons training',
            'Leadership development'
          ],
          'elite'
        )}

        <Text style={styles.sectionTitle}>Training Features</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Flexible Schedule</Text>
              <Text style={styles.bookingOptionDescription}>
                Morning, evening, and weekend classes
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Class Duration</Text>
              <Text style={styles.bookingOptionDescription}>
                60-minute focused training sessions
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Training Locations</Text>
              <Text style={styles.bookingOptionDescription}>
                Professional dojos and training centers
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Users size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Class Size</Text>
              <Text style={styles.bookingOptionDescription}>
                Small groups for personalized attention
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Shield size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Safety Focus</Text>
              <Text style={styles.bookingOptionDescription}>
                Proper technique and protective equipment
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Award size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Belt System</Text>
              <Text style={styles.bookingOptionDescription}>
                Recognized progression and certification
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Martial Arts Training</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}