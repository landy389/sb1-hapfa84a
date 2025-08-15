import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, TextInput } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Car, Fuel, TriangleAlert as AlertTriangle } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FuelDeliveryScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedFuelType, setSelectedFuelType] = useState<string>('ron95');
  const [fuelAmount, setFuelAmount] = useState<string>('20');
  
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
    emergencyContainer: {
      backgroundColor: colors.error + '20',
      padding: 16,
      borderRadius: 12,
      marginBottom: 24,
      flexDirection: 'row',
      alignItems: 'center',
      borderLeftWidth: 4,
      borderLeftColor: colors.error,
    },
    emergencyIcon: {
      marginRight: 12,
    },
    emergencyText: {
      ...typography.body2,
      color: colors.error,
      flex: 1,
      fontWeight: '600',
    },
    fuelTypeContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    fuelTypeOption: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginHorizontal: 4,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: 'transparent',
    },
    selectedFuelType: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLight,
    },
    fuelTypeTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
    },
    selectedFuelTypeTitle: {
      color: colors.primary,
    },
    fuelTypePrice: {
      ...typography.h4,
      color: colors.text,
    },
    selectedFuelTypePrice: {
      color: colors.primary,
    },
    fuelTypeDescription: {
      ...typography.caption,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: 4,
    },
    amountContainer: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
    },
    amountLabel: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 12,
    },
    amountButtons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    amountButton: {
      flex: 1,
      backgroundColor: colors.background,
      borderRadius: 8,
      padding: 12,
      marginHorizontal: 4,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },
    selectedAmountButton: {
      backgroundColor: colors.primaryLight,
      borderColor: colors.primary,
    },
    amountButtonText: {
      ...typography.subtitle2,
      color: colors.text,
    },
    selectedAmountButtonText: {
      color: colors.primary,
    },
    customAmountContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    customAmountInput: {
      flex: 1,
      height: 48,
      backgroundColor: colors.background,
      borderRadius: 8,
      paddingHorizontal: 16,
      fontFamily: 'Inter-Regular',
      fontSize: 16,
      color: colors.text,
      marginRight: 8,
    },
    literLabel: {
      ...typography.subtitle1,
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
    emergencyButton: {
      backgroundColor: colors.error,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      marginBottom: 16,
    },
    emergencyButtonText: {
      ...typography.button,
      color: 'white',
    },
  });

  const fuelTypes = [
    { id: 'ron95', name: 'RON 95', price: 2.05, description: 'Regular unleaded' },
    { id: 'ron97', name: 'RON 97', price: 2.35, description: 'Premium unleaded' },
    { id: 'diesel', name: 'Diesel', price: 2.15, description: 'Euro 5 diesel' },
  ];

  const predefinedAmounts = ['10', '20', '30', '50'];

  const getFuelPrice = () => {
    const selectedFuel = fuelTypes.find(fuel => fuel.id === selectedFuelType);
    return selectedFuel ? selectedFuel.price : 2.05;
  };

  const getDeliveryFee = () => {
    const amount = parseInt(fuelAmount);
    if (amount >= 30) return 15;
    if (amount >= 20) return 20;
    return 25;
  };

  const getServiceFee = () => 10;

  const getTotalCost = () => {
    const amount = parseInt(fuelAmount) || 0;
    const fuelCost = amount * getFuelPrice();
    const deliveryFee = getDeliveryFee();
    const serviceFee = getServiceFee();
    return fuelCost + deliveryFee + serviceFee;
  };

  const handleBookService = () => {
    const selectedFuel = fuelTypes.find(fuel => fuel.id === selectedFuelType);
    router.push({
      pathname: '/services/booking-confirmation',
      params: {
        serviceName: 'Emergency Fuel Delivery',
        servicePrice: `RM ${getTotalCost().toFixed(2)}`,
        serviceDescription: `${fuelAmount}L of ${selectedFuel?.name} fuel delivery`,
        serviceType: selectedFuelType
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/33688/delicate-arch-night-stars-landscape.jpg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Emergency Fuel Delivery</Text>
        <Text style={styles.description}>
          Running low on fuel? Our emergency fuel delivery service brings fuel directly to your location. 
          Available 24/7 for roadside emergencies and urgent situations.
        </Text>

        <View style={styles.emergencyContainer}>
          <AlertTriangle size={20} color={colors.error} style={styles.emergencyIcon} />
          <Text style={styles.emergencyText}>
            Emergency service available 24/7. Average delivery time: 30-45 minutes.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Select Fuel Type</Text>
        
        <View style={styles.fuelTypeContainer}>
          {fuelTypes.map((fuel) => (
            <Pressable
              key={fuel.id}
              style={[
                styles.fuelTypeOption,
                selectedFuelType === fuel.id && styles.selectedFuelType
              ]}
              onPress={() => setSelectedFuelType(fuel.id)}
            >
              <Text style={[
                styles.fuelTypeTitle,
                selectedFuelType === fuel.id && styles.selectedFuelTypeTitle
              ]}>
                {fuel.name}
              </Text>
              <Text style={[
                styles.fuelTypePrice,
                selectedFuelType === fuel.id && styles.selectedFuelTypePrice
              ]}>
                RM {fuel.price.toFixed(2)}/L
              </Text>
              <Text style={styles.fuelTypeDescription}>{fuel.description}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.amountContainer}>
          <Text style={styles.amountLabel}>Fuel Amount (Liters)</Text>
          
          <View style={styles.amountButtons}>
            {predefinedAmounts.map((amount) => (
              <Pressable
                key={amount}
                style={[
                  styles.amountButton,
                  fuelAmount === amount && styles.selectedAmountButton
                ]}
                onPress={() => setFuelAmount(amount)}
              >
                <Text style={[
                  styles.amountButtonText,
                  fuelAmount === amount && styles.selectedAmountButtonText
                ]}>
                  {amount}L
                </Text>
              </Pressable>
            ))}
          </View>
          
          <View style={styles.customAmountContainer}>
            <TextInput
              style={styles.customAmountInput}
              placeholder="Custom amount"
              placeholderTextColor={colors.textTertiary}
              value={fuelAmount}
              onChangeText={setFuelAmount}
              keyboardType="numeric"
            />
            <Text style={styles.literLabel}>Liters</Text>
          </View>
        </View>

        <View style={styles.totalContainer}>
          <Text style={styles.sectionTitle}>Cost Breakdown</Text>
          
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Fuel ({fuelAmount}L × RM {getFuelPrice().toFixed(2)})</Text>
            <Text style={styles.totalValue}>RM {((parseInt(fuelAmount) || 0) * getFuelPrice()).toFixed(2)}</Text>
          </View>
          
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Delivery Fee</Text>
            <Text style={styles.totalValue}>RM {getDeliveryFee().toFixed(2)}</Text>
          </View>
          
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Service Fee</Text>
            <Text style={styles.totalValue}>RM {getServiceFee().toFixed(2)}</Text>
          </View>
          
          <View style={styles.finalTotalRow}>
            <Text style={styles.finalTotalLabel}>Total</Text>
            <Text style={styles.finalTotalValue}>RM {getTotalCost().toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            Minimum order: 10 liters. Payment required before delivery. Valid ID must be presented upon delivery.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Service Details</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.error} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Emergency Delivery</Text>
              <Text style={styles.bookingOptionDescription}>
                30-45 minute delivery time
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Delivery Location</Text>
              <Text style={styles.bookingOptionDescription}>
                Roadside, parking lot, or accessible location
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
            <Fuel size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Professional Service</Text>
              <Text style={styles.bookingOptionDescription}>
                Safe fuel transfer with proper equipment
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.emergencyButton}
          onPress={() => router.push('/emergency')}
        >
          <Text style={styles.emergencyButtonText}>EMERGENCY REQUEST</Text>
        </Pressable>

        <Pressable 
          style={styles.bookButton}
          onPress={handleBookService}
        >
          <Text style={styles.bookButtonText}>Schedule Fuel Delivery</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}