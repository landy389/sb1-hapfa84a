import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Sparkles, Palette, Award } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HennaServicesScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState<string>('traditional');
  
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
    designsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    designItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    designImage: {
      width: '100%',
      height: 120,
      borderRadius: 8,
      marginBottom: 8,
    },
    designTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
  });

  const renderHennaPackage = (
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

  const hennaDesigns = [
    { 
      id: '1', 
      title: 'Traditional', 
      image: 'https://images.pexels.com/photos/1021140/pexels-photo-1021140.jpeg'
    },
    { 
      id: '2', 
      title: 'Modern', 
      image: 'https://images.pexels.com/photos/1038041/pexels-photo-1038041.jpeg'
    },
    { 
      id: '3', 
      title: 'Arabic', 
      image: 'https://images.pexels.com/photos/1021142/pexels-photo-1021142.jpeg'
    },
    { 
      id: '4', 
      title: 'Minimalist', 
      image: 'https://images.pexels.com/photos/1021144/pexels-photo-1021144.jpeg'
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/1021140/pexels-photo-1021140.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Henna Services</Text>
        <Text style={styles.description}>
          Beautiful, temporary body art created with natural henna paste. Our skilled artists 
          create intricate designs for special occasions, celebrations, or as a unique form of 
          self-expression that lasts 1-3 weeks.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            We use 100% natural henna paste made from organic ingredients. Our henna contains no 
            chemical additives, PPD, or synthetic dyes, making it safe for most skin types. Each 
            application includes aftercare instructions to maximize color and longevity.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Design Styles</Text>
        
        <View style={styles.designsContainer}>
          {hennaDesigns.map(design => (
            <View key={design.id} style={styles.designItem}>
              <Image 
                source={{ uri: design.image }}
                style={styles.designImage}
                resizeMode="cover"
              />
              <Text style={styles.designTitle}>{design.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Service</Text>
        
        {renderHennaPackage(
          'Traditional Henna', 
          'Classic hand or foot design',
          'RM 129', 
          [
            'Consultation and design selection',
            'One hand or foot coverage',
            'Traditional patterns',
            'Natural henna paste application',
            'Drying and sealing',
            'Aftercare instructions',
            'Duration: 45-60 minutes'
          ],
          'traditional',
          true
        )}
        
        {renderHennaPackage(
          'Bridal Henna', 
          'Elaborate wedding designs',
          'RM 299', 
          [
            'Pre-appointment consultation',
            'Custom design creation',
            'Both hands and feet coverage',
            'Intricate, detailed patterns',
            'Premium natural henna',
            'Extended application time',
            'Drying assistance',
            'Aftercare kit',
            'Touch-up service',
            'Duration: 2-3 hours'
          ],
          'bridal'
        )}
        
        {renderHennaPackage(
          'Party Henna', 
          'Quick designs for events',
          'RM 79', 
          [
            'Small to medium design',
            'Quick application',
            'Choice of popular patterns',
            'Natural henna paste',
            'Drying guidance',
            'Aftercare instructions',
            'Duration: 15-30 minutes'
          ],
          'party'
        )}
        
        {renderHennaPackage(
          'Custom Design', 
          'Personalized henna artwork',
          'RM 179', 
          [
            'Design consultation',
            'Custom pattern creation',
            'Medium to large coverage area',
            'Personalized elements',
            'Natural henna application',
            'Drying and sealing',
            'Aftercare instructions',
            'Duration: 60-90 minutes'
          ],
          'custom'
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
              <Text style={styles.bookingOptionTitle}>Service Duration</Text>
              <Text style={styles.bookingOptionDescription}>
                15 minutes to 3 hours depending on design
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Location Options</Text>
              <Text style={styles.bookingOptionDescription}>
                In-studio or on-site for events
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Palette size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Natural Ingredients</Text>
              <Text style={styles.bookingOptionDescription}>
                100% organic henna paste
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Sparkles size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Custom Designs</Text>
              <Text style={styles.bookingOptionDescription}>
                Personalized patterns available
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Award size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Expert Artists</Text>
              <Text style={styles.bookingOptionDescription}>
                Skilled in traditional and modern techniques
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Henna Service</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}