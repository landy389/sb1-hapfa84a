import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, User, Shield, TriangleAlert as AlertTriangle, FileText } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VaccinesScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedVaccine, setSelectedVaccine] = useState<string>('');
  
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
    vaccineContainer: {
      backgroundColor: colors.card,
      borderRadius: 12,
      marginBottom: 16,
      borderWidth: 2,
      borderColor: 'transparent',
    },
    selectedVaccine: {
      borderColor: colors.primary,
    },
    vaccineHeader: {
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
    vaccineContent: {
      flex: 1,
    },
    vaccineTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 2,
    },
    vaccineSubtitle: {
      ...typography.caption,
      color: colors.textSecondary,
      marginBottom: 4,
    },
    vaccinePrice: {
      ...typography.h3,
      color: colors.primary,
    },
    vaccineDetails: {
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
    multiSelectContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    vaccineOption: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderWidth: 2,
      borderColor: 'transparent',
    },
    selectedVaccineOption: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLight,
    },
    vaccineOptionTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
    },
    selectedVaccineOptionTitle: {
      color: colors.primary,
    },
    vaccineOptionPrice: {
      ...typography.h5,
      color: colors.text,
      marginBottom: 4,
    },
    selectedVaccineOptionPrice: {
      color: colors.primary,
    },
    vaccineOptionDescription: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    totalContainer: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    totalLabel: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    totalValue: {
      ...typography.body2,
      color: colors.text,
    },
    finalTotalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: 8,
      marginTop: 8,
    },
    finalTotalLabel: {
      ...typography.subtitle1,
      color: colors.text,
    },
    finalTotalValue: {
      ...typography.h3,
      color: colors.primary,
    },
  });

  const vaccines = [
    {
      id: 'flu',
      title: 'Flu Vaccine',
      price: 'RM 129',
      description: 'Seasonal influenza protection',
      selected: false
    },
    {
      id: 'covid',
      title: 'COVID-19 Vaccine',
      price: 'RM 149',
      description: 'Latest booster available',
      selected: false
    },
    {
      id: 'pneumonia',
      title: 'Pneumonia Vaccine',
      price: 'RM 199',
      description: 'Pneumococcal protection',
      selected: false
    },
    {
      id: 'tdap',
      title: 'Tdap Vaccine',
      price: 'RM 179',
      description: 'Tetanus, diphtheria, pertussis',
      selected: false
    },
    {
      id: 'shingles',
      title: 'Shingles Vaccine',
      price: 'RM 249',
      description: 'Herpes zoster prevention',
      selected: false
    },
    {
      id: 'hpv',
      title: 'HPV Vaccine',
      price: 'RM 299',
      description: 'Human papillomavirus protection',
      selected: false
    },
  ];

  const [selectedVaccines, setSelectedVaccines] = useState<string[]>([]);

  const toggleVaccineSelection = (id: string) => {
    if (selectedVaccines.includes(id)) {
      setSelectedVaccines(selectedVaccines.filter(vaccineId => vaccineId !== id));
    } else {
      setSelectedVaccines([...selectedVaccines, id]);
    }
  };

  const getServiceFee = () => 50;
  const getHomeVisitFee = () => 75;

  const getTotalCost = () => {
    let vaccineTotal = 0;
    selectedVaccines.forEach(id => {
      const vaccine = vaccines.find(v => v.id === id);
      if (vaccine) {
        vaccineTotal += parseInt(vaccine.price.replace('RM ', ''));
      }
    });
    
    return vaccineTotal + getServiceFee() + getHomeVisitFee();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Vaccines at Home</Text>
        <Text style={styles.description}>
          Professional vaccination services administered in the comfort of your home by licensed 
          healthcare providers. Choose from a variety of vaccines to protect yourself and your 
          family from preventable diseases.
        </Text>

        <View style={styles.warningContainer}>
          <AlertTriangle size={20} color={colors.warning} style={styles.warningIcon} />
          <Text style={styles.warningText}>
            A pre-vaccination health screening will be conducted before administration. 
            Some vaccines may not be suitable for individuals with certain medical conditions.
          </Text>
        </View>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All vaccines are administered by registered nurses or pharmacists. You'll receive 
            a digital vaccination record and can schedule multiple vaccines in a single visit.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Select Vaccines</Text>
        
        <View style={styles.multiSelectContainer}>
          {vaccines.map((vaccine) => (
            <Pressable
              key={vaccine.id}
              style={[
                styles.vaccineOption,
                selectedVaccines.includes(vaccine.id) && styles.selectedVaccineOption
              ]}
              onPress={() => toggleVaccineSelection(vaccine.id)}
            >
              <Text style={[
                styles.vaccineOptionTitle,
                selectedVaccines.includes(vaccine.id) && styles.selectedVaccineOptionTitle
              ]}>
                {vaccine.title}
              </Text>
              <Text style={[
                styles.vaccineOptionPrice,
                selectedVaccines.includes(vaccine.id) && styles.selectedVaccineOptionPrice
              ]}>
                {vaccine.price}
              </Text>
              <Text style={styles.vaccineOptionDescription}>{vaccine.description}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.totalContainer}>
          <Text style={styles.sectionTitle}>Cost Summary</Text>
          
          {selectedVaccines.map(id => {
            const vaccine = vaccines.find(v => v.id === id);
            return vaccine ? (
              <View key={id} style={styles.totalRow}>
                <Text style={styles.totalLabel}>{vaccine.title}</Text>
                <Text style={styles.totalValue}>{vaccine.price}</Text>
              </View>
            ) : null;
          })}
          
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Service Fee</Text>
            <Text style={styles.totalValue}>RM {getServiceFee().toFixed(2)}</Text>
          </View>
          
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Home Visit Fee</Text>
            <Text style={styles.totalValue}>RM {getHomeVisitFee().toFixed(2)}</Text>
          </View>
          
          <View style={styles.finalTotalRow}>
            <Text style={styles.finalTotalLabel}>Total</Text>
            <Text style={styles.finalTotalValue}>
              RM {selectedVaccines.length > 0 ? getTotalCost().toFixed(2) : '0.00'}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Service Features</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Flexible Scheduling</Text>
              <Text style={styles.bookingOptionDescription}>
                Book appointments at your convenience
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Quick Service</Text>
              <Text style={styles.bookingOptionDescription}>
                30-minute appointment for vaccinations
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Home Comfort</Text>
              <Text style={styles.bookingOptionDescription}>
                Avoid exposure at clinics or pharmacies
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <User size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Licensed Professionals</Text>
              <Text style={styles.bookingOptionDescription}>
                Registered nurses or pharmacists
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <FileText size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Digital Records</Text>
              <Text style={styles.bookingOptionDescription}>
                Electronic vaccination certificates
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Shield size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Safety Protocols</Text>
              <Text style={styles.bookingOptionDescription}>
                Strict adherence to vaccination guidelines
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={[
            styles.bookButton,
            selectedVaccines.length === 0 && { opacity: 0.5 }
          ]}
          onPress={() => selectedVaccines.length > 0 && router.push('/services/booking-confirmation')}
          disabled={selectedVaccines.length === 0}
        >
          <Text style={styles.bookButtonText}>
            {selectedVaccines.length > 0 ? 'Book Vaccination' : 'Select at least one vaccine'}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}