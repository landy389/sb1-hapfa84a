import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, Video, BookOpen, Download, MessageSquare, AlignCenterVertical as Certificate } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OnlineCoursesScreen() {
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
    coursesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    courseItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    courseIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    courseTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
  });

  const renderCoursePackage = (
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

  const courses = [
    { id: '1', title: 'Web Development', icon: <BookOpen size={24} color={colors.primary} /> },
    { id: '2', title: 'Data Science', icon: <BookOpen size={24} color={colors.primary} /> },
    { id: '3', title: 'Digital Marketing', icon: <BookOpen size={24} color={colors.primary} /> },
    { id: '4', title: 'Graphic Design', icon: <BookOpen size={24} color={colors.primary} /> },
    { id: '5', title: 'Business Management', icon: <BookOpen size={24} color={colors.primary} /> },
    { id: '6', title: 'Mobile App Development', icon: <BookOpen size={24} color={colors.primary} /> },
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
        <Text style={styles.title}>Online Courses</Text>
        <Text style={styles.description}>
          Self-paced learning with expert guidance. Our online courses offer flexible, 
          high-quality education in a variety of subjects, allowing you to learn new skills 
          and advance your career on your own schedule.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All our courses are developed by industry experts and include lifetime access to course 
            materials, regular updates, and completion certificates recognized by employers.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Popular Courses</Text>
        
        <View style={styles.coursesContainer}>
          {courses.map(course => (
            <View key={course.id} style={styles.courseItem}>
              <View style={styles.courseIcon}>
                {course.icon}
              </View>
              <Text style={styles.courseTitle}>{course.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Course Package</Text>
        
        {renderCoursePackage(
          'Basic Course', 
          'Essential learning materials',
          'RM 99', 
          [
            'Full course curriculum',
            'Video lectures',
            'Reading materials',
            'Basic exercises',
            '3-month access',
            'Course completion certificate',
            'Email support'
          ],
          'basic'
        )}
        
        {renderCoursePackage(
          'Standard Course', 
          'Comprehensive learning experience',
          'RM 199', 
          [
            'Complete course curriculum',
            'HD video lectures',
            'Comprehensive reading materials',
            'Interactive exercises',
            'Quizzes and assessments',
            'Lifetime access',
            'Course completion certificate',
            'Email and forum support',
            'Monthly live Q&A sessions'
          ],
          'standard',
          true
        )}
        
        {renderCoursePackage(
          'Premium Course', 
          'Advanced learning with mentorship',
          'RM 349', 
          [
            'Complete course curriculum',
            'HD video lectures',
            'Comprehensive reading materials',
            'Advanced interactive exercises',
            'Graded assignments and projects',
            'Lifetime access with updates',
            'Accredited certification',
            'Priority support',
            'Weekly live Q&A sessions',
            'One-on-one mentorship sessions',
            'Career guidance and networking',
            'Exclusive community access'
          ],
          'premium'
        )}

        <Text style={styles.sectionTitle}>Course Features</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Video size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>HD Video Lectures</Text>
              <Text style={styles.bookingOptionDescription}>
                High-quality instructional videos
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Download size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Downloadable Resources</Text>
              <Text style={styles.bookingOptionDescription}>
                Study materials and practice files
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Self-Paced Learning</Text>
              <Text style={styles.bookingOptionDescription}>
                Learn on your own schedule
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <BookOpen size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Comprehensive Content</Text>
              <Text style={styles.bookingOptionDescription}>
                In-depth coverage of all topics
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MessageSquare size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Instructor Support</Text>
              <Text style={styles.bookingOptionDescription}>
                Get help when you need it
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Certificate size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Certification</Text>
              <Text style={styles.bookingOptionDescription}>
                Recognized completion certificates
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Enroll Now</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}