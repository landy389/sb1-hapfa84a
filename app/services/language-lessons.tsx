import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Globe, MessageSquare, Video } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LanguageLessonsScreen() {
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
    languagesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    languageItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    languageIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    languageTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
    languageFlag: {
      fontSize: 24,
      marginBottom: 4,
    },
  });

  const renderLanguagePackage = (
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

  const languages = [
    { id: '1', title: 'English', flag: '🇺🇸', icon: <Globe size={24} color={colors.primary} /> },
    { id: '2', title: 'Spanish', flag: '🇪🇸', icon: <Globe size={24} color={colors.primary} /> },
    { id: '3', title: 'French', flag: '🇫🇷', icon: <Globe size={24} color={colors.primary} /> },
    { id: '4', title: 'German', flag: '🇩🇪', icon: <Globe size={24} color={colors.primary} /> },
    { id: '5', title: 'Chinese', flag: '🇨🇳', icon: <Globe size={24} color={colors.primary} /> },
    { id: '6', title: 'Japanese', flag: '🇯🇵', icon: <Globe size={24} color={colors.primary} /> },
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
        <Text style={styles.title}>Language Lessons</Text>
        <Text style={styles.description}>
          Learn a new language or improve your current language skills with our expert instructors. 
          Our language lessons are tailored to your proficiency level and learning goals, whether 
          for travel, business, or personal enrichment.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All our language instructors are native or fluent speakers with teaching certifications. 
            We offer both in-person and online lessons with flexible scheduling options.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Available Languages</Text>
        
        <View style={styles.languagesContainer}>
          {languages.map(language => (
            <View key={language.id} style={styles.languageItem}>
              <Text style={styles.languageFlag}>{language.flag}</Text>
              <View style={styles.languageIcon}>
                {language.icon}
              </View>
              <Text style={styles.languageTitle}>{language.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Lesson Package</Text>
        
        {renderLanguagePackage(
          'Single Lesson', 
          'One-time language session',
          'RM 149', 
          [
            '60-minute private lesson',
            'Personalized curriculum',
            'Level assessment',
            'Learning materials included',
            'Homework assignments',
            'Progress tracking',
            'Available for all languages'
          ],
          'single'
        )}
        
        {renderLanguagePackage(
          'Standard Package', 
          '4 lessons per month',
          'RM 499', 
          [
            'Four 60-minute private lessons',
            'Comprehensive learning plan',
            'Initial proficiency assessment',
            'Weekly progress reports',
            'Custom learning materials',
            'Homework and practice exercises',
            'Direct communication with instructor',
            'Monthly progress evaluation',
            'Flexible scheduling'
          ],
          'standard',
          true
        )}
        
        {renderLanguagePackage(
          'Intensive Package', 
          '8 lessons per month',
          'RM 899', 
          [
            'Eight 60-minute private lessons',
            'Accelerated learning program',
            'Detailed proficiency assessment',
            'Bi-weekly progress reports',
            'Premium learning materials',
            'Comprehensive practice exercises',
            'Direct instructor communication',
            'Monthly evaluation meetings',
            'Conversation practice sessions',
            'Cultural immersion activities',
            'Priority scheduling'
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
                Morning, evening, and weekend sessions
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Session Duration</Text>
              <Text style={styles.bookingOptionDescription}>
                60-minute focused learning sessions
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Location Options</Text>
              <Text style={styles.bookingOptionDescription}>
                In-person or online lessons available
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Globe size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Native Speakers</Text>
              <Text style={styles.bookingOptionDescription}>
                Learn from native or fluent instructors
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MessageSquare size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Conversation Practice</Text>
              <Text style={styles.bookingOptionDescription}>
                Real-world speaking and listening skills
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Video size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Online Platform</Text>
              <Text style={styles.bookingOptionDescription}>
                High-quality video lessons with interactive tools
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Language Lesson</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}