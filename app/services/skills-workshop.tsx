import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Users, Briefcase, Award } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SkillsWorkshopScreen() {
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
    workshopsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    workshopItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    workshopIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    workshopTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
  });

  const renderWorkshopPackage = (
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

  const workshops = [
    { id: '1', title: 'Public Speaking', icon: <Briefcase size={24} color={colors.primary} /> },
    { id: '2', title: 'Leadership', icon: <Briefcase size={24} color={colors.primary} /> },
    { id: '3', title: 'Time Management', icon: <Briefcase size={24} color={colors.primary} /> },
    { id: '4', title: 'Financial Literacy', icon: <Briefcase size={24} color={colors.primary} /> },
    { id: '5', title: 'Negotiation Skills', icon: <Briefcase size={24} color={colors.primary} /> },
    { id: '6', title: 'Creative Problem Solving', icon: <Briefcase size={24} color={colors.primary} /> },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Skills Workshops</Text>
        <Text style={styles.description}>
          Practical workshops for essential skills development. Our interactive sessions help you 
          build valuable personal and professional skills through hands-on activities, expert 
          instruction, and real-world applications.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All workshops are led by industry professionals with extensive experience in their fields. 
            Participants receive practical tools and strategies they can immediately apply in their 
            personal and professional lives.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Popular Workshops</Text>
        
        <View style={styles.workshopsContainer}>
          {workshops.map(workshop => (
            <View key={workshop.id} style={styles.workshopItem}>
              <View style={styles.workshopIcon}>
                {workshop.icon}
              </View>
              <Text style={styles.workshopTitle}>{workshop.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Workshop Format</Text>
        
        {renderWorkshopPackage(
          'Group Workshop', 
          'Interactive small group session',
          'RM 179', 
          [
            '3-hour interactive workshop',
            'Small group setting (8-12 participants)',
            'Expert facilitator',
            'Hands-on activities',
            'Practical skill-building exercises',
            'Workshop materials included',
            'Certificate of completion',
            'Post-workshop resources'
          ],
          'group',
          true
        )}
        
        {renderWorkshopPackage(
          'Private Workshop', 
          'Customized individual or team session',
          'RM 499', 
          [
            '3-hour private workshop',
            'Customized for individual or small team',
            'Dedicated expert facilitator',
            'Personalized skill development',
            'Tailored exercises and activities',
            'Comprehensive materials package',
            'Certificate of completion',
            'Extended post-workshop support',
            'Follow-up consultation'
          ],
          'private'
        )}
        
        {renderWorkshopPackage(
          'Intensive Workshop Series', 
          'Comprehensive multi-session program',
          'RM 899', 
          [
            'Series of four 3-hour workshops',
            'Progressive skill development',
            'Expert facilitator throughout series',
            'Comprehensive skill-building curriculum',
            'Advanced exercises and activities',
            'Complete materials package',
            'Personalized feedback and coaching',
            'Implementation planning',
            'Certificate of mastery',
            'One-on-one follow-up sessions',
            'Ongoing support resources'
          ],
          'intensive'
        )}

        <Text style={styles.sectionTitle}>Workshop Features</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Regular Schedule</Text>
              <Text style={styles.bookingOptionDescription}>
                Workshops held weekly at convenient times
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Focused Sessions</Text>
              <Text style={styles.bookingOptionDescription}>
                3-hour intensive skill development
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Convenient Locations</Text>
              <Text style={styles.bookingOptionDescription}>
                Central venues or online participation
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Users size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Interactive Format</Text>
              <Text style={styles.bookingOptionDescription}>
                Engaging activities and discussions
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Briefcase size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Practical Application</Text>
              <Text style={styles.bookingOptionDescription}>
                Real-world skills you can use immediately
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Award size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Certification</Text>
              <Text style={styles.bookingOptionDescription}>
                Professional development recognition
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Workshop</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}