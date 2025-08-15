import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, GraduationCap, BookOpen, ChartBar as BarChart } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TestPreparationScreen() {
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
    testsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    testItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    testIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    testTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
  });

  const renderTestPackage = (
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

  const tests = [
    { id: '1', title: 'SAT', icon: <GraduationCap size={24} color={colors.primary} /> },
    { id: '2', title: 'ACT', icon: <GraduationCap size={24} color={colors.primary} /> },
    { id: '3', title: 'GMAT', icon: <GraduationCap size={24} color={colors.primary} /> },
    { id: '4', title: 'GRE', icon: <GraduationCap size={24} color={colors.primary} /> },
    { id: '5', title: 'TOEFL', icon: <GraduationCap size={24} color={colors.primary} /> },
    { id: '6', title: 'IELTS', icon: <GraduationCap size={24} color={colors.primary} /> },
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
        <Text style={styles.title}>Test Preparation</Text>
        <Text style={styles.description}>
          Specialized coaching for standardized tests to help you achieve your target scores. 
          Our expert instructors provide personalized strategies, practice materials, and 
          comprehensive review to maximize your performance on test day.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            Our test prep instructors have scored in the top percentiles of their respective exams 
            and have extensive experience helping students improve their scores significantly.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Available Tests</Text>
        
        <View style={styles.testsContainer}>
          {tests.map(test => (
            <View key={test.id} style={styles.testItem}>
              <View style={styles.testIcon}>
                {test.icon}
              </View>
              <Text style={styles.testTitle}>{test.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Prep Package</Text>
        
        {renderTestPackage(
          'Essentials Package', 
          'Core test preparation',
          'RM 249', 
          [
            '4 hours of expert instruction',
            'Initial diagnostic assessment',
            'Core content review',
            'Test-taking strategies',
            'Official practice materials',
            'Personalized study plan',
            'Score improvement guarantee'
          ],
          'essentials'
        )}
        
        {renderTestPackage(
          'Comprehensive Package', 
          'Complete test preparation',
          'RM 699', 
          [
            '12 hours of expert instruction',
            'Comprehensive diagnostic assessment',
            'Complete content review',
            'Advanced test-taking strategies',
            'Full set of practice materials',
            'Customized study plan',
            'Practice test analysis',
            'Targeted weakness improvement',
            'Email support between sessions',
            'Score improvement guarantee'
          ],
          'standard',
          true
        )}
        
        {renderTestPackage(
          'Premium Package', 
          'Intensive test preparation',
          'RM 1299', 
          [
            '24 hours of expert instruction',
            'Advanced diagnostic assessment',
            'Comprehensive content mastery',
            'Expert test-taking strategies',
            'Premium practice materials',
            'Personalized study curriculum',
            'Multiple full-length practice tests',
            'Detailed performance analytics',
            'Unlimited email support',
            'One-on-one review sessions',
            'Extended score improvement guarantee',
            'Application strategy consultation'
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
                Sessions scheduled around test dates
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Session Duration</Text>
              <Text style={styles.bookingOptionDescription}>
                2-hour focused preparation sessions
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Location Options</Text>
              <Text style={styles.bookingOptionDescription}>
                In-person or online sessions available
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <GraduationCap size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Expert Instructors</Text>
              <Text style={styles.bookingOptionDescription}>
                Top-scoring test specialists
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <BookOpen size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Official Materials</Text>
              <Text style={styles.bookingOptionDescription}>
                Latest test prep resources included
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <BarChart size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Score Analytics</Text>
              <Text style={styles.bookingOptionDescription}>
                Detailed performance tracking and analysis
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Test Prep</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}