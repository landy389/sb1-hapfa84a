import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Scissors, User, Award } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HairColoringScreen() {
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
    colorOptionsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    colorOption: {
      width: '23%',
      aspectRatio: 1,
      borderRadius: 12,
      marginBottom: 8,
      borderWidth: 2,
      borderColor: 'transparent',
    },
    selectedColorOption: {
      borderColor: colors.primary,
    },
    stylistsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    stylistItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    stylistAvatar: {
      width: 64,
      height: 64,
      borderRadius: 32,
      marginBottom: 8,
    },
    stylistName: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
      marginBottom: 4,
    },
    stylistSpecialty: {
      ...typography.caption,
      color: colors.textSecondary,
      textAlign: 'center',
    },
  });

  const renderColorPackage = (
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

  const colorOptions = [
    { id: '1', color: '#8C4A3C' }, // Auburn
    { id: '2', color: '#000000' }, // Black
    { id: '3', color: '#4C3A2D' }, // Dark Brown
    { id: '4', color: '#7B5C43' }, // Light Brown
    { id: '5', color: '#DEBA97' }, // Blonde
    { id: '6', color: '#C0C0C0' }, // Silver
    { id: '7', color: '#B76E79' }, // Rose Gold
    { id: '8', color: '#4B0082' }, // Indigo
  ];

  const stylists = [
    { 
      id: '1', 
      name: 'Jessica Kim', 
      specialty: 'Color Specialist',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
    },
    { 
      id: '2', 
      name: 'Alex Chen', 
      specialty: 'Balayage Expert',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg'
    },
    { 
      id: '3', 
      name: 'Mia Johnson', 
      specialty: 'Fashion Colors',
      image: 'https://images.pexels.com/photos/3992656/pexels-photo-3992656.png'
    },
    { 
      id: '4', 
      name: 'Ryan Park', 
      specialty: 'Highlights Expert',
      image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg'
    },
  ];

  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/3993323/pexels-photo-3993323.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Hair Coloring</Text>
        <Text style={styles.description}>
          Transform your look with our professional hair coloring services. Our expert colorists 
          provide personalized consultations and use premium products to create beautiful, 
          vibrant, and long-lasting color results.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All our colorists are certified professionals with specialized training in color techniques. 
            We use ammonia-free and conditioning color products to minimize damage and maximize shine.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Color Options</Text>
        
        <View style={styles.colorOptionsContainer}>
          {colorOptions.map(option => (
            <Pressable
              key={option.id}
              style={[
                styles.colorOption,
                { backgroundColor: option.color },
                selectedColor === option.id && styles.selectedColorOption
              ]}
              onPress={() => setSelectedColor(option.id)}
            />
          ))}
        </View>

        <Text style={styles.sectionTitle}>Our Color Specialists</Text>
        
        <View style={styles.stylistsContainer}>
          {stylists.map(stylist => (
            <View key={stylist.id} style={styles.stylistItem}>
              <Image 
                source={{ uri: stylist.image }}
                style={styles.stylistAvatar}
              />
              <Text style={styles.stylistName}>{stylist.name}</Text>
              <Text style={styles.stylistSpecialty}>{stylist.specialty}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Coloring Service</Text>
        
        {renderColorPackage(
          'Single Process Color', 
          'All-over hair color application',
          'RM 249', 
          [
            'Professional color consultation',
            'Premium hair color products',
            'All-over color application',
            'Shampoo and conditioning',
            'Blow dry and style',
            'Color care recommendations',
            'Duration: 90 minutes'
          ],
          'single'
        )}
        
        {renderColorPackage(
          'Highlights/Lowlights', 
          'Dimensional color technique',
          'RM 349', 
          [
            'Detailed color consultation',
            'Custom highlight/lowlight placement',
            'Premium foiling technique',
            'Toner application (if needed)',
            'Shampoo and deep conditioning',
            'Blow dry and style',
            'Color maintenance plan',
            'Duration: 2-3 hours'
          ],
          'standard',
          true
        )}
        
        {renderColorPackage(
          'Balayage/Ombré', 
          'Hand-painted color gradation',
          'RM 499', 
          [
            'Comprehensive color consultation',
            'Customized color selection',
            'Hand-painted technique',
            'Specialized processing method',
            'Toner application',
            'Bond-building treatment',
            'Shampoo and deep conditioning',
            'Blow dry and style',
            'Detailed aftercare instructions',
            'Follow-up gloss treatment (within 2 weeks)',
            'Duration: 3-4 hours'
          ],
          'premium'
        )}

        <Text style={styles.sectionTitle}>Service Features</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Consultation Required</Text>
              <Text style={styles.bookingOptionDescription}>
                Color assessment before service
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Service Duration</Text>
              <Text style={styles.bookingOptionDescription}>
                1.5-4 hours depending on service
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Salon Location</Text>
              <Text style={styles.bookingOptionDescription}>
                Professional color studio environment
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Scissors size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Premium Products</Text>
              <Text style={styles.bookingOptionDescription}>
                High-quality, gentle color formulas
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <User size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Expert Colorists</Text>
              <Text style={styles.bookingOptionDescription}>
                Specialized color training and certification
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Award size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Color Guarantee</Text>
              <Text style={styles.bookingOptionDescription}>
                Complimentary adjustments within 2 weeks
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Hair Coloring</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}