import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Sparkles, Palette, Award } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ManicurePedicureScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState<string>('classic');
  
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
      width: '18%',
      aspectRatio: 1,
      borderRadius: 12,
      marginBottom: 8,
      borderWidth: 2,
      borderColor: 'transparent',
    },
    selectedColorOption: {
      borderColor: colors.primary,
    },
  });

  const renderNailPackage = (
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
    { id: '1', color: '#FF0000' }, // Red
    { id: '2', color: '#FF69B4' }, // Pink
    { id: '3', color: '#800080' }, // Purple
    { id: '4', color: '#0000FF' }, // Blue
    { id: '5', color: '#008000' }, // Green
    { id: '6', color: '#FFFF00' }, // Yellow
    { id: '7', color: '#FFA500' }, // Orange
    { id: '8', color: '#A52A2A' }, // Brown
    { id: '9', color: '#000000' }, // Black
    { id: '10', color: '#FFFFFF' }, // White
  ];

  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/939836/pexels-photo-939836.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Manicure & Pedicure</Text>
        <Text style={styles.description}>
          Pamper your hands and feet with our professional nail care services. Our skilled 
          technicians provide meticulous nail grooming, relaxing massages, and beautiful polish 
          application for healthy, well-maintained nails.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            We use premium, non-toxic nail products and maintain the highest standards of 
            cleanliness and sanitation. All tools are sterilized between clients, and 
            disposable items are used whenever possible.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Polish Colors</Text>
        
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

        <Text style={styles.sectionTitle}>Select Service</Text>
        
        {renderNailPackage(
          'Classic Manicure', 
          'Essential nail care for hands',
          'RM 69', 
          [
            'Nail shaping',
            'Cuticle care',
            'Hand exfoliation',
            'Hand massage',
            'Polish application',
            'Quick-dry top coat',
            'Duration: 45 minutes'
          ],
          'manicure'
        )}
        
        {renderNailPackage(
          'Classic Pedicure', 
          'Essential nail care for feet',
          'RM 89', 
          [
            'Foot soak',
            'Nail shaping',
            'Cuticle care',
            'Callus removal',
            'Foot exfoliation',
            'Foot massage',
            'Polish application',
            'Quick-dry top coat',
            'Duration: 60 minutes'
          ],
          'pedicure'
        )}
        
        {renderNailPackage(
          'Deluxe Mani-Pedi Combo', 
          'Complete hand and foot treatment',
          'RM 129', 
          [
            'Classic manicure service',
            'Classic pedicure service',
            'Extended massage',
            'Paraffin treatment',
            'Premium polish application',
            'Hydrating mask for hands and feet',
            'Refreshments during service',
            'Duration: 90 minutes'
          ],
          'classic',
          true
        )}
        
        {renderNailPackage(
          'Gel Manicure & Pedicure', 
          'Long-lasting gel polish treatment',
          'RM 179', 
          [
            'Nail preparation and shaping',
            'Cuticle care',
            'Hand and foot exfoliation',
            'Gel polish application',
            'LED curing',
            'Extended massage',
            'Hydrating oil treatment',
            'Lasts 2-3 weeks',
            'Duration: 120 minutes'
          ],
          'gel'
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
                45-120 minutes depending on service
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Salon Environment</Text>
              <Text style={styles.bookingOptionDescription}>
                Clean, comfortable nail stations
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Palette size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Premium Products</Text>
              <Text style={styles.bookingOptionDescription}>
                High-quality, non-toxic nail polishes
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Sparkles size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Nail Art Available</Text>
              <Text style={styles.bookingOptionDescription}>
                Custom designs upon request
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Award size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Certified Technicians</Text>
              <Text style={styles.bookingOptionDescription}>
                Experienced and professionally trained
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Nail Service</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}