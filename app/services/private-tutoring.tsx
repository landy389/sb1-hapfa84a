import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, BookOpen, GraduationCap, User } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PrivateTutoringScreen() {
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
    subjectsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    subjectItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    subjectIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    subjectTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
  });

  const renderTutoringPackage = (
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

  const subjects = [
    { id: '1', title: 'Mathematics', icon: <BookOpen size={24} color={colors.primary} /> },
    { id: '2', title: 'Science', icon: <BookOpen size={24} color={colors.primary} /> },
    { id: '3', title: 'English', icon: <BookOpen size={24} color={colors.primary} /> },
    { id: '4', title: 'History', icon: <BookOpen size={24} color={colors.primary} /> },
    { id: '5', title: 'Computer Science', icon: <BookOpen size={24} color={colors.primary} /> },
    { id: '6', title: 'Languages', icon: <BookOpen size={24} color={colors.primary} /> },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/4145354/pexels-photo-4145354.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Private Tutoring</Text>
        <Text style={styles.description}>
          Personalized one-on-one tutoring sessions with qualified tutors. Our tutors provide 
          customized learning plans to help students achieve their academic goals and improve 
          their understanding of challenging subjects.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All our tutors are thoroughly vetted, have relevant degrees, and extensive teaching experience. 
            We match students with tutors based on learning style, academic needs, and personality.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Available Subjects</Text>
        
        <View style={styles.subjectsContainer}>
          {subjects.map(subject => (
            <View key={subject.id} style={styles.subjectItem}>
              <View style={styles.subjectIcon}>
                {subject.icon}
              </View>
              <Text style={styles.subjectTitle}>{subject.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Tutoring Package</Text>
        
        {renderTutoringPackage(
          'Single Session', 
          'One-time tutoring session',
          'RM 199', 
          [
            '90-minute tutoring session',
            'Personalized lesson plan',
            'Pre-session assessment',
            'Post-session summary',
            'Learning materials included',
            'Homework assistance',
            'Available for all subjects'
          ],
          'single'
        )}
        
        {renderTutoringPackage(
          'Standard Package', 
          '4 sessions per month',
          'RM 699', 
          [
            'Four 90-minute sessions',
            'Comprehensive learning plan',
            'Initial academic assessment',
            'Weekly progress reports',
            'Custom study materials',
            'Homework and assignment help',
            'Direct communication with tutor',
            'Monthly progress evaluation',
            'Flexible scheduling'
          ],
          'standard',
          true
        )}
        
        {renderTutoringPackage(
          'Intensive Package', 
          '8 sessions per month',
          'RM 1299', 
          [
            'Eight 90-minute sessions',
            'Intensive learning program',
            'Detailed academic assessment',
            'Bi-weekly progress reports',
            'Premium study materials',
            'Comprehensive assignment support',
            'Direct tutor communication',
            'Monthly parent-tutor meetings',
            'Exam preparation support',
            'Priority scheduling',
            'Additional online support'
          ],
          'intensive'
        )}

        <Text style={styles.sectionTitle}>Service Features</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Flexible Scheduling</Text>
              <Text style={styles.bookingOptionDescription}>
                Weekday, evening, and weekend sessions available
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Session Duration</Text>
              <Text style={styles.bookingOptionDescription}>
                90-minute focused learning sessions
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Location Options</Text>
              <Text style={styles.bookingOptionDescription}>
                In-home, online, or at learning centers
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <GraduationCap size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Qualified Tutors</Text>
              <Text style={styles.bookingOptionDescription}>
                Experienced teachers with relevant degrees
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <User size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Personalized Approach</Text>
              <Text style={styles.bookingOptionDescription}>
                Customized to student's learning style
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <BookOpen size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Learning Materials</Text>
              <Text style={styles.bookingOptionDescription}>
                Custom materials provided for each session
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Tutoring Session</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}