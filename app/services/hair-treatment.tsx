import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Droplet, Sparkles, Award } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HairTreatmentScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState<string>('hydration');
  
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
    benefitsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    benefitItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    benefitIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    benefitTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
  });

  const renderTreatmentPackage = (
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

  const benefits = [
    { id: '1', title: 'Repairs Damage', icon: <Sparkles size={24} color={colors.primary} /> },
    { id: '2', title: 'Adds Moisture', icon: <Droplet size={24} color={colors.primary} /> },
    { id: '3', title: 'Reduces Breakage', icon: <Sparkles size={24} color={colors.primary} /> },
    { id: '4', title: 'Enhances Shine', icon: <Sparkles size={24} color={colors.primary} /> },
    { id: '5', title: 'Improves Texture', icon: <Droplet size={24} color={colors.primary} /> },
    { id: '6', title: 'Protects Color', icon: <Droplet size={24} color={colors.primary} /> },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/3993444/pexels-photo-3993444.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Hair Treatment</Text>
        <Text style={styles.description}>
          Restore and revitalize your hair with our professional treatment services. Our specialized 
          treatments address various hair concerns including damage, dryness, frizz, and lack of shine, 
          leaving your hair healthier, stronger, and more beautiful.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            We use premium, salon-exclusive treatment products with advanced formulations to deliver 
            visible results from the first application. All treatments are customized to your specific 
            hair type and concerns.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Benefits</Text>
        
        <View style={styles.benefitsContainer}>
          {benefits.map(benefit => (
            <View key={benefit.id} style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                {benefit.icon}
              </View>
              <Text style={styles.benefitTitle}>{benefit.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Treatment</Text>
        
        {renderTreatmentPackage(
          'Hydration Treatment', 
          'Deep moisture replenishment',
          'RM 199', 
          [
            'Hair and scalp analysis',
            'Clarifying pre-treatment',
            'Intensive moisture mask',
            'Steam infusion',
            'Scalp massage',
            'Blow dry and style',
            'Hydration home care advice',
            'Duration: 60 minutes'
          ],
          'hydration',
          true
        )}
        
        {renderTreatmentPackage(
          'Protein Reconstruction', 
          'Repair for damaged hair',
          'RM 249', 
          [
            'Detailed hair assessment',
            'Clarifying preparation',
            'Bond-building treatment',
            'Protein reconstruction therapy',
            'Heat-activated processing',
            'Sealing treatment',
            'Blow dry and style',
            'Customized aftercare plan',
            'Duration: 75 minutes'
          ],
          'protein'
        )}
        
        {renderTreatmentPackage(
          'Keratin Smoothing', 
          'Anti-frizz and smoothing treatment',
          'RM 399', 
          [
            'Comprehensive consultation',
            'Clarifying preparation',
            'Professional keratin application',
            'Heat-activated processing',
            'Flat iron sealing',
            'Finishing products',
            'Blow dry and style',
            'Detailed aftercare instructions',
            'Take-home maintenance product',
            'Follow-up consultation',
            'Duration: 2-3 hours'
          ],
          'keratin'
        )}

        <Text style={styles.sectionTitle}>Service Features</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Consultation Included</Text>
              <Text style={styles.bookingOptionDescription}>
                Personalized treatment recommendation
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Treatment Duration</Text>
              <Text style={styles.bookingOptionDescription}>
                60-180 minutes depending on service
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Salon Environment</Text>
              <Text style={styles.bookingOptionDescription}>
                Professional treatment stations
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Droplet size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Premium Products</Text>
              <Text style={styles.bookingOptionDescription}>
                Salon-exclusive treatment formulas
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Sparkles size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Visible Results</Text>
              <Text style={styles.bookingOptionDescription}>
                Immediate improvement in hair condition
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Award size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Expert Technicians</Text>
              <Text style={styles.bookingOptionDescription}>
                Specialized in hair restoration treatments
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Hair Treatment</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}