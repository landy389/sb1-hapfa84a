import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Sparkles, FileText, User } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SkinCareConsultationScreen() {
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
    concernsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    concernItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    concernIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    concernTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
  });

  const renderConsultationPackage = (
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

  const skinConcerns = [
    { id: '1', title: 'Acne', icon: <Sparkles size={24} color={colors.primary} /> },
    { id: '2', title: 'Aging', icon: <Sparkles size={24} color={colors.primary} /> },
    { id: '3', title: 'Hyperpigmentation', icon: <Sparkles size={24} color={colors.primary} /> },
    { id: '4', title: 'Dryness', icon: <Sparkles size={24} color={colors.primary} /> },
    { id: '5', title: 'Sensitivity', icon: <Sparkles size={24} color={colors.primary} /> },
    { id: '6', title: 'Rosacea', icon: <Sparkles size={24} color={colors.primary} /> },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Skin Care Consultation</Text>
        <Text style={styles.description}>
          Personalized skin analysis and treatment plans from licensed estheticians. 
          Our comprehensive consultations address your specific skin concerns and provide 
          customized recommendations for products and treatments.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            Our skin care consultations use advanced analysis tools to assess your skin condition 
            beyond what's visible to the naked eye. We consider factors like hydration levels, 
            oil production, and skin texture to create truly personalized recommendations.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Common Skin Concerns</Text>
        
        <View style={styles.concernsContainer}>
          {skinConcerns.map(concern => (
            <View key={concern.id} style={styles.concernItem}>
              <View style={styles.concernIcon}>
                {concern.icon}
              </View>
              <Text style={styles.concernTitle}>{concern.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Consultation</Text>
        
        {renderConsultationPackage(
          'Basic Skin Analysis', 
          'Essential skin assessment',
          'RM 129', 
          [
            'Visual skin examination',
            'Skin type determination',
            'Basic concern identification',
            'Product recommendations',
            'Simple skin care routine',
            'Duration: 30 minutes'
          ],
          'basic'
        )}
        
        {renderConsultationPackage(
          'Comprehensive Consultation', 
          'Detailed skin assessment and plan',
          'RM 199', 
          [
            'Advanced skin analysis',
            'Digital skin imaging',
            'Detailed concern assessment',
            'Customized treatment plan',
            'Product recommendations',
            'Personalized skin care routine',
            'Lifestyle and nutrition advice',
            'Follow-up support',
            'Duration: 60 minutes'
          ],
          'standard',
          true
        )}
        
        {renderConsultationPackage(
          'Premium Skin Journey', 
          'Complete skin transformation program',
          'RM 349', 
          [
            'Comprehensive skin analysis',
            'Advanced digital imaging',
            'In-depth consultation',
            'Customized treatment plan',
            'Mini facial treatment',
            'Product samples',
            'Detailed home care protocol',
            'Nutritional guidance',
            'Two follow-up consultations',
            'Ongoing support for 3 months',
            'Duration: 90 minutes initial session'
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
                Appointments available 7 days a week
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Consultation Duration</Text>
              <Text style={styles.bookingOptionDescription}>
                30-90 minutes depending on service
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Private Setting</Text>
              <Text style={styles.bookingOptionDescription}>
                Comfortable consultation environment
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Sparkles size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Advanced Analysis</Text>
              <Text style={styles.bookingOptionDescription}>
                Professional skin assessment tools
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <FileText size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Written Plan</Text>
              <Text style={styles.bookingOptionDescription}>
                Detailed treatment and product recommendations
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <User size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Licensed Estheticians</Text>
              <Text style={styles.bookingOptionDescription}>
                Skin care specialists with advanced training
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Skin Consultation</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}