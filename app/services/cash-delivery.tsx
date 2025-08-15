import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, TextInput } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, Banknote, TriangleAlert as AlertTriangle } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CashDeliveryScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedAmount, setSelectedAmount] = useState<string>('200');
  const [customAmount, setCustomAmount] = useState<string>('');
  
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
    amountGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    amountOption: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: 'transparent',
    },
    selectedAmount: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLight,
    },
    amountText: {
      ...typography.h3,
      color: colors.text,
      marginBottom: 4,
    },
    selectedAmountText: {
      color: colors.primary,
    },
    amountLabel: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    customAmountContainer: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
    },
    customAmountLabel: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 8,
    },
    customAmountInput: {
      height: 48,
      backgroundColor: colors.background,
      borderRadius: 8,
      paddingHorizontal: 16,
      fontFamily: 'Inter-Regular',
      fontSize: 18,
      color: colors.text,
      textAlign: 'center',
    },
    feeContainer: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
    },
    feeRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    feeLabel: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    feeValue: {
      ...typography.body2,
      color: colors.text,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: 8,
      marginTop: 8,
    },
    totalLabel: {
      ...typography.subtitle1,
      color: colors.text,
    },
    totalValue: {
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
  });

  const predefinedAmounts = [
    { value: '100', label: 'RM 100' },
    { value: '200', label: 'RM 200' },
    { value: '500', label: 'RM 500' },
    { value: '1000', label: 'RM 1,000' },
  ];

  const getDeliveryFee = () => {
    const amount = parseInt(customAmount || selectedAmount);
    if (amount <= 200) return 15;
    if (amount <= 500) return 25;
    if (amount <= 1000) return 35;
    return 50;
  };

  const getServiceFee = () => {
    const amount = parseInt(customAmount || selectedAmount);
    return Math.max(10, amount * 0.02); // 2% or minimum RM 10
  };

  const getTotalAmount = () => {
    const amount = parseInt(customAmount || selectedAmount);
    return amount + getDeliveryFee() + getServiceFee();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <Image 
        source={{ uri: 'https://images.pexels.com/photos/164527/pexels-photo-164527.jpeg' }}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ChevronLeft size={24} color="white" />
      </Pressable>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Emergency Cash Delivery</Text>
        <Text style={styles.description}>
          Need cash urgently? Our secure cash delivery service brings cash directly to your location. 
          Available 24/7 for emergency situations.
        </Text>

        <View style={styles.warningContainer}>
          <AlertTriangle size={20} color={colors.warning} style={styles.warningIcon} />
          <Text style={styles.warningText}>
            Valid ID required upon delivery. Service available for verified users only.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Select Amount</Text>
        
        <View style={styles.amountGrid}>
          {predefinedAmounts.map((amount) => (
            <Pressable
              key={amount.value}
              style={[
                styles.amountOption,
                selectedAmount === amount.value && !customAmount && styles.selectedAmount
              ]}
              onPress={() => {
                setSelectedAmount(amount.value);
                setCustomAmount('');
              }}
            >
              <Text style={[
                styles.amountText,
                selectedAmount === amount.value && !customAmount && styles.selectedAmountText
              ]}>
                {amount.label}
              </Text>
              <Text style={styles.amountLabel}>Quick Select</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.customAmountContainer}>
          <Text style={styles.customAmountLabel}>Custom Amount</Text>
          <TextInput
            style={styles.customAmountInput}
            placeholder="Enter amount (RM)"
            placeholderTextColor={colors.textTertiary}
            value={customAmount}
            onChangeText={(text) => {
              setCustomAmount(text);
              if (text) setSelectedAmount('');
            }}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.feeContainer}>
          <Text style={styles.sectionTitle}>Fee Breakdown</Text>
          
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Cash Amount</Text>
            <Text style={styles.feeValue}>RM {customAmount || selectedAmount}</Text>
          </View>
          
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Delivery Fee</Text>
            <Text style={styles.feeValue}>RM {getDeliveryFee().toFixed(2)}</Text>
          </View>
          
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Service Fee</Text>
            <Text style={styles.feeValue}>RM {getServiceFee().toFixed(2)}</Text>
          </View>
          
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total to Pay</Text>
            <Text style={styles.totalValue}>RM {getTotalAmount().toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            Delivery typically takes 30-60 minutes. You'll receive real-time tracking updates.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Delivery Details</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Delivery Time</Text>
              <Text style={styles.bookingOptionDescription}>
                ASAP (30-60 minutes)
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Delivery Location</Text>
              <Text style={styles.bookingOptionDescription}>
                Current location or saved address
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Banknote size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Payment Method</Text>
              <Text style={styles.bookingOptionDescription}>
                Card payment required before delivery
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Request Cash Delivery</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}