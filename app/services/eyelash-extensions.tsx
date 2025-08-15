import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Sparkles, Eye, Award } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EyelashExtensionsScreen() {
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
    stylesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    styleItem: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: 'center',
    },
    styleImage: {
      width: '100%',
      height: 120,
      borderRadius: 8,
      marginBottom: 8,
    },
    styleTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
  });

  const renderLashPackage = (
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

  const lashStyles = [
    { 
      id: '1', 
      title: 'Natural Look', 
      image: 'https://images.pexels.com/photos/3373716/pexels-photo-3373716.jpeg'
    },
    { 
      id: '2', 
      title: 'Glamour', 
      image: 'https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg'
    },
    { 
      id: '3', 
      title: 'Cat Eye', 
      image: 'https://images.pexels.com/photos/2695538/pexels-photo-2695538.jpeg'
    },
    { 
      id: '4', 
      title: 'Doll Eye', 
      image: 'https://images.pexels.com/photos/2683284/pexels-photo-2683284.jpeg'
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/3373716/pexels-photo-3373716.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Eyelash Extensions</Text>
        <Text style={styles.description}>
          Enhance your natural beauty with our professional eyelash extension services. 
          Our skilled lash artists apply individual extensions to create fuller, longer 
          lashes that frame your eyes beautifully and eliminate the need for mascara.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All our lash artists are certified professionals who use premium, lightweight 
            extensions and medical-grade adhesives. Each service includes a consultation 
            to determine the best length, curl, and style for your eye shape.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Lash Styles</Text>
        
        <View style={styles.stylesContainer}>
          {lashStyles.map(style => (
            <View key={style.id} style={styles.styleItem}>
              <Image 
                source={{ uri: style.image }}
                style={styles.styleImage}
                resizeMode="cover"
              />
              <Text style={styles.styleTitle}>{style.title}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Service</Text>
        
        {renderLashPackage(
          'Classic Lash Extensions', 
          'One extension per natural lash',
          'RM 149', 
          [
            'Consultation and eye assessment',
            'Customized lash selection',
            'One-by-one application technique',
            'Natural-looking enhancement',
            'Aftercare instructions',
            'Lasts 2-3 weeks',
            'Duration: 90 minutes'
          ],
          'classic',
          true
        )}
        
        {renderLashPackage(
          'Volume Lash Extensions', 
          'Multiple extensions per natural lash',
          'RM 249', 
          [
            'Detailed consultation',
            'Customized lash selection',
            'Fan technique application',
            'Fluffy, voluminous result',
            'Aftercare kit included',
            'Lasts 3-4 weeks',
            'Duration: 120 minutes'
          ],
          'volume'
        )}
        
        {renderLashPackage(
          'Hybrid Lash Extensions', 
          'Combination of classic and volume',
          'RM 199', 
          [
            'Comprehensive consultation',
            'Mixed application technique',
            'Textured, dimensional result',
            'Balance of definition and volume',
            'Aftercare kit included',
            'Lasts 3-4 weeks',
            'Duration: 105 minutes'
          ],
          'hybrid'
        )}
        
        {renderLashPackage(
          'Lash Fill', 
          'Maintenance for existing extensions',
          'RM 99', 
          [
            'Removal of outgrown extensions',
            'Application of new extensions',
            'Refresh and restore fullness',
            'Recommended every 2-3 weeks',
            'Duration: 60 minutes'
          ],
          'fill'
        )}

        <Text style={styles.sectionTitle}>Service Features</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Consultation Included</Text>
              <Text style={styles.bookingOptionDescription}>
                Personalized style recommendation
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Service Duration</Text>
              <Text style={styles.bookingOptionDescription}>
                60-120 minutes depending on service
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Comfortable Setting</Text>
              <Text style={styles.bookingOptionDescription}>
                Relaxing, dedicated lash studio
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Sparkles size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Premium Materials</Text>
              <Text style={styles.bookingOptionDescription}>
                High-quality lashes and medical-grade adhesive
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Eye size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Customized Design</Text>
              <Text style={styles.bookingOptionDescription}>
                Tailored to your eye shape and preferences
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Award size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Certified Lash Artists</Text>
              <Text style={styles.bookingOptionDescription}>
                Trained and experienced professionals
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Lash Extensions</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}