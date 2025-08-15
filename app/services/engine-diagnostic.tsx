import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Car, Cpu, AlertTriangle } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EngineDiagnosticScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<string>('basic');
  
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
    warningContainer: {
      backgroundColor: colors.warning + '20',
      padding: 16,
      borderRadius: 12,
      marginBottom: 24,
      flexDirection: 'row',
      alignItems: 'center',
      borderLeftWidth: 4,
      borderLeftColor: colors.warning,
    },
    warningIcon: {
      marginRight: 12,
    },
    warningText: {
      ...typography.body2,
      color: colors.warning,
      flex: 1,
      fontWeight: '600',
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
  });

  const renderDiagnosticOption = (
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
          selectedOption === value && styles.selectedOption
        ]}
        onPress={() => setSelectedOption(value)}
      >
        <View style={styles.optionHeader}>
          <View style={[
            styles.checkIcon, 
            selectedOption === value && styles.selectedCheckIcon
          ]}>
            {selectedOption === value && <Check size={16} color="white" />}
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

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/3807329/pexels-photo-3807329.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Engine Diagnostic Scan</Text>
        <Text style={styles.description}>
          Advanced computer diagnostic testing to identify engine problems and performance issues. 
          Our certified technicians use professional-grade diagnostic equipment to scan your vehicle's computer systems.
        </Text>

        <View style={styles.warningContainer}>
          <AlertTriangle size={20} color={colors.warning} style={styles.warningIcon} />
          <Text style={styles.warningText}>
            Check engine light on? Don't ignore it. Early diagnosis can prevent costly repairs.
          </Text>
        </View>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            Our diagnostic scan covers engine, transmission, ABS, airbag, and other critical systems. 
            You'll receive a detailed report with error codes and recommended actions.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Select Diagnostic Package</Text>
        
        {renderDiagnosticOption(
          'Basic Engine Scan', 
          'Essential engine diagnostic check',
          'RM 149', 
          [
            'Engine computer system scan',
            'Error code reading and interpretation',
            'Basic performance analysis',
            'Check engine light diagnosis',
            'Emissions system check',
            'Digital diagnostic report',
            'Estimated time: 30 minutes'
          ],
          'basic'
        )}
        
        {renderDiagnosticOption(
          'Comprehensive System Scan', 
          'Complete vehicle diagnostic analysis',
          'RM 299', 
          [
            'Full engine diagnostic scan',
            'Transmission system analysis',
            'ABS and brake system check',
            'Airbag system diagnostic',
            'Climate control system scan',
            'Electrical system analysis',
            'Performance data logging',
            'Detailed diagnostic report with photos',
            'Repair recommendations and cost estimates',
            'Estimated time: 60 minutes'
          ],
          'comprehensive',
          true
        )}
        
        {renderDiagnosticOption(
          'Advanced Performance Analysis', 
          'In-depth engine performance evaluation',
          'RM 449', 
          [
            'Complete system diagnostic scan',
            'Real-time performance monitoring',
            'Fuel system efficiency analysis',
            'Ignition system timing check',
            'Compression test analysis',
            'Exhaust emissions testing',
            'Engine management optimization',
            'Performance enhancement recommendations',
            'Comprehensive technical report',
            'Follow-up consultation included',
            'Estimated time: 90 minutes'
          ],
          'advanced'
        )}

        <Text style={styles.sectionTitle}>Service Details</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Schedule Diagnostic</Text>
              <Text style={styles.bookingOptionDescription}>
                Book a convenient time for engine analysis
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.secondary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Same-Day Service</Text>
              <Text style={styles.bookingOptionDescription}>
                Urgent diagnostic available with advance notice
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Service Location</Text>
              <Text style={styles.bookingOptionDescription}>
                Mobile diagnostic service at your location
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Car size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Vehicle</Text>
              <Text style={styles.bookingOptionDescription}>
                2019 Toyota Camry
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Cpu size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Professional Equipment</Text>
              <Text style={styles.bookingOptionDescription}>
                Latest diagnostic scanners and analysis tools
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Engine Diagnostic</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}