import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Users, Heart, Bot as Lotus } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function YogaScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState<string>('group');
  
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

  const renderYogaPackage = (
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

  const yogaStyles = [
    { id: '1', title: 'Hatha Yoga', icon: <Lotus size={24} color={colors.primary} /> },
    { id: '2', title: 'Vinyasa Flow', icon: <Lotus size={24} color={colors.primary} /> },
    { id: '3', title: 'Yin Yoga', icon: <Lotus size={24} color={colors.primary} /> },
    { id: '4', title: 'Power Yoga', icon: <Lotus size={24} color={colors.primary} /> },
    { id: '5', title: 'Restorative', icon: <Lotus size={24} color={colors.primary} /> },
    { id: '6', title: 'Meditation', icon: <Lotus size={24} color={colors.primary} /> },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/4056535/pexels-photo-4056535.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Yoga Classes</Text>
        <Text style={styles.description}>
          Improve flexibility, strength, and mental well-being through yoga practice. 
          Our certified yoga instructors offer classes for all levels, focusing on proper 
          alignment, breathing techniques, and mindfulness.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            Our yoga instructors are RYT-certified with extensive teaching experience. 
            Classes are designed to be accessible for all levels while providing options 
            for advancement as your practice develops.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Yoga Styles</Text>
        
        <View style={styles.stylesContainer}>
          {yogaStyles.map(style => (
            <View key={style.id} style={styles.styleItem}>
              <View style={styles.styleIcon}>
                {style.icon}
              </View>
              <Text style={styles.styleTitle}>{style.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Class Package</Text>
        
        {renderYogaPackage(
          'Group Classes', 
          'Practice in a supportive community',
          'RM 169', 
          [
            'Four 75-minute group classes',
            'Small class size (max 12 students)',
            'All props provided',
            'Suitable for all levels',
            'Alignment guidance',
            'Breathing techniques',
            'Flexible scheduling'
          ],
          'group',
          true
        )}
        
        {renderYogaPackage(
          'Private Sessions', 
          'Personalized one-on-one instruction',
          'RM 349', 
          [
            'Four 60-minute private sessions',
            'Personalized practice development',
            'Custom sequences for your needs',
            'Detailed alignment guidance',
            'Specific goal focus',
            'Modifications for injuries or conditions',
            'Flexible scheduling',
            'Progress tracking'
          ],
          'private'
        )}
        
        {renderYogaPackage(
          'Yoga Retreat', 
          'Immersive yoga experience',
          'RM 599', 
          [
            'Full-day retreat (6 hours)',
            'Multiple yoga sessions',
            'Meditation practices',
            'Breathing workshops',
            'Healthy lunch included',
            'Relaxation techniques',
            'Community connection',
            'Take-home practice guide',
            'Small group setting (max 10)',
            'All props and materials provided'
          ],
          'retreat'
        )}

        <Text style={styles.sectionTitle}>Class Features</Text>
        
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
                75-minute complete yoga practice
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Serene Studios</Text>
              <Text style={styles.bookingOptionDescription}>
                Peaceful, dedicated yoga spaces
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Users size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>All Experience Levels</Text>
              <Text style={styles.bookingOptionDescription}>
                Beginner to advanced practitioners welcome
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Lotus size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Props Provided</Text>
              <Text style={styles.bookingOptionDescription}>
                Mats, blocks, straps, and blankets available
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Heart size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Holistic Approach</Text>
              <Text style={styles.bookingOptionDescription}>
                Mind-body connection and wellness focus
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Yoga Classes</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}