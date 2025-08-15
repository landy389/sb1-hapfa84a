import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, TextInput } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Check, Info, Calendar, Clock, MapPin, DollarSign, TrendingUp, Shield } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CurrencyExchangeScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [fromCurrency, setFromCurrency] = useState<string>('MYR');
  const [toCurrency, setToCurrency] = useState<string>('USD');
  const [amount, setAmount] = useState<string>('1000');
  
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
    exchangeCard: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
    },
    currencyRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    currencySelector: {
      flex: 1,
      backgroundColor: colors.background,
      borderRadius: 8,
      padding: 12,
      marginRight: 8,
    },
    currencyLabel: {
      ...typography.caption,
      color: colors.textSecondary,
      marginBottom: 4,
    },
    currencyCode: {
      ...typography.subtitle1,
      color: colors.text,
    },
    swapButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
    },
    amountInput: {
      backgroundColor: colors.background,
      borderRadius: 8,
      padding: 12,
      marginBottom: 16,
    },
    amountLabel: {
      ...typography.caption,
      color: colors.textSecondary,
      marginBottom: 4,
    },
    amountField: {
      ...typography.h3,
      color: colors.text,
      fontFamily: 'Inter-Regular',
    },
    rateContainer: {
      backgroundColor: colors.primaryLight,
      padding: 12,
      borderRadius: 8,
      marginBottom: 16,
    },
    rateText: {
      ...typography.subtitle1,
      color: colors.primary,
      textAlign: 'center',
    },
    rateSubtext: {
      ...typography.caption,
      color: colors.primary,
      textAlign: 'center',
      marginTop: 4,
    },
    resultContainer: {
      backgroundColor: colors.success + '20',
      padding: 16,
      borderRadius: 8,
      borderLeftWidth: 4,
      borderLeftColor: colors.success,
    },
    resultLabel: {
      ...typography.caption,
      color: colors.success,
      marginBottom: 4,
    },
    resultAmount: {
      ...typography.h2,
      color: colors.success,
    },
    currencyGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    currencyOption: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: 'transparent',
    },
    selectedCurrency: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLight,
    },
    currencyFlag: {
      fontSize: 32,
      marginBottom: 8,
    },
    currencyName: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
    },
    currencySymbol: {
      ...typography.caption,
      color: colors.textSecondary,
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

  const currencies = [
    { code: 'MYR', name: 'Malaysian Ringgit', flag: '🇲🇾', rate: 1.0 },
    { code: 'USD', name: 'US Dollar', flag: '🇺🇸', rate: 0.22 },
    { code: 'EUR', name: 'Euro', flag: '🇪🇺', rate: 0.20 },
    { code: 'GBP', name: 'British Pound', flag: '🇬🇧', rate: 0.17 },
    { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬', rate: 0.30 },
    { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵', rate: 32.50 },
    { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', rate: 0.33 },
    { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳', rate: 1.58 },
  ];

  const getExchangeRate = () => {
    const fromRate = currencies.find(c => c.code === fromCurrency)?.rate || 1;
    const toRate = currencies.find(c => c.code === toCurrency)?.rate || 1;
    return toRate / fromRate;
  };

  const getConvertedAmount = () => {
    const rate = getExchangeRate();
    return (parseFloat(amount) * rate).toFixed(2);
  };

  const swapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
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
        <Text style={styles.title}>Currency Exchange Service</Text>
        <Text style={styles.description}>
          Professional currency exchange service with competitive rates. We deliver foreign currency 
          directly to your location with secure handling and real-time exchange rates.
        </Text>

        <View style={styles.infoContainer}>
          <Info size={20} color={colors.primary} style={styles.infoIcon} />
          <Text style={styles.infoText}>
            All rates are updated in real-time. Service fee of RM 25 applies for delivery. 
            Minimum exchange amount: RM 500.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Currency Calculator</Text>
        
        <View style={styles.exchangeCard}>
          <View style={styles.amountInput}>
            <Text style={styles.amountLabel}>Amount to Exchange</Text>
            <TextInput
              style={styles.amountField}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="Enter amount"
              placeholderTextColor={colors.textTertiary}
            />
          </View>
          
          <View style={styles.currencyRow}>
            <Pressable style={styles.currencySelector}>
              <Text style={styles.currencyLabel}>From</Text>
              <Text style={styles.currencyCode}>
                {currencies.find(c => c.code === fromCurrency)?.flag} {fromCurrency}
              </Text>
            </Pressable>
            
            <Pressable style={styles.swapButton} onPress={swapCurrencies}>
              <TrendingUp size={20} color={colors.primary} />
            </Pressable>
            
            <Pressable style={styles.currencySelector}>
              <Text style={styles.currencyLabel}>To</Text>
              <Text style={styles.currencyCode}>
                {currencies.find(c => c.code === toCurrency)?.flag} {toCurrency}
              </Text>
            </Pressable>
          </View>
          
          <View style={styles.rateContainer}>
            <Text style={styles.rateText}>
              1 {fromCurrency} = {getExchangeRate().toFixed(4)} {toCurrency}
            </Text>
            <Text style={styles.rateSubtext}>Live exchange rate</Text>
          </View>
          
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>You will receive</Text>
            <Text style={styles.resultAmount}>
              {getConvertedAmount()} {toCurrency}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Popular Currencies</Text>
        
        <View style={styles.currencyGrid}>
          {currencies.slice(0, 6).map((currency) => (
            <Pressable
              key={currency.code}
              style={[
                styles.currencyOption,
                (toCurrency === currency.code || fromCurrency === currency.code) && styles.selectedCurrency
              ]}
              onPress={() => {
                if (fromCurrency === currency.code) {
                  setToCurrency(currency.code);
                } else {
                  setToCurrency(currency.code);
                }
              }}
            >
              <Text style={styles.currencyFlag}>{currency.flag}</Text>
              <Text style={styles.currencyName}>{currency.code}</Text>
              <Text style={styles.currencySymbol}>{currency.name}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Service Details</Text>
        
        <View style={styles.bookingOptionsContainer}>
          <Pressable style={styles.bookingOption}>
            <Calendar size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Delivery Time</Text>
              <Text style={styles.bookingOptionDescription}>
                Same-day delivery available (2-4 hours)
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Clock size={24} color={colors.secondary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Express Service</Text>
              <Text style={styles.bookingOptionDescription}>
                1-hour delivery for urgent requests (+RM 50)
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <MapPin size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Delivery Location</Text>
              <Text style={styles.bookingOptionDescription}>
                Home, office, or hotel delivery available
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <Shield size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Secure Handling</Text>
              <Text style={styles.bookingOptionDescription}>
                Insured delivery with ID verification required
              </Text>
            </View>
          </Pressable>
          
          <Pressable style={styles.bookingOption}>
            <DollarSign size={24} color={colors.primary} />
            <View style={styles.bookingOptionContent}>
              <Text style={styles.bookingOptionTitle}>Competitive Rates</Text>
              <Text style={styles.bookingOptionDescription}>
                Real-time rates with transparent pricing
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable 
          style={styles.bookButton}
          onPress={() => router.push('/services/booking-confirmation')}
        >
          <Text style={styles.bookButtonText}>Book Currency Exchange</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}