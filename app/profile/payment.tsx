import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Plus, CreditCard, CircleDollarSign } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PaymentMethodsScreen() {
  const { colors } = useTheme();
  const router = useRouter();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
    },
    backButton: {
      marginRight: 16,
    },
    title: {
      ...typography.h3,
      color: colors.text,
    },
    content: {
      flex: 1,
      padding: 16,
    },
    addCard: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 24,
    },
    addCardIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    addCardText: {
      ...typography.subtitle1,
      color: colors.text,
    },
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      ...typography.subtitle2,
      color: colors.textSecondary,
      marginBottom: 16,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    card: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    cardIcon: {
      marginRight: 12,
    },
    cardInfo: {
      flex: 1,
    },
    cardNumber: {
      ...typography.subtitle1,
      color: colors.text,
    },
    cardExpiry: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    defaultBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      backgroundColor: colors.primaryLight,
      borderRadius: 4,
    },
    defaultText: {
      ...typography.caption,
      color: colors.primary,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>Payment Methods</Text>
      </View>
      
      <ScrollView style={styles.content}>
        <Pressable 
          style={styles.addCard}
          onPress={() => router.push('/profile/payment/add')}
        >
          <View style={styles.addCardIcon}>
            <Plus size={24} color={colors.primary} />
          </View>
          <Text style={styles.addCardText}>Add New Payment Method</Text>
        </Pressable>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Saved Cards</Text>
          
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <CreditCard size={24} color={colors.primary} style={styles.cardIcon} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardNumber}>•••• •••• •••• 1234</Text>
                <Text style={styles.cardExpiry}>Expires 12/25</Text>
              </View>
              <View style={styles.defaultBadge}>
                <Text style={styles.defaultText}>Default</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <CreditCard size={24} color={colors.primary} style={styles.cardIcon} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardNumber}>•••• •••• •••• 5678</Text>
                <Text style={styles.cardExpiry}>Expires 09/24</Text>
              </View>
            </View>
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Other Payment Methods</Text>
          
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <CircleDollarSign size={24} color={colors.primary} style={styles.cardIcon} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardNumber}>Cash Payment</Text>
                <Text style={styles.cardExpiry}>Pay directly to service provider</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}