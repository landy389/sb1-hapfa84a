import React from 'react';
import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, ArrowRight } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Service {
  id: string;
  nameKey: string;
  descriptionKey: string;
  price: string;
  route: string;
}

export default function EmergencyCategory() {
  const { colors } = useTheme();
  const { t } = useLanguage();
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
    serviceItem: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    serviceName: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
    },
    serviceDescription: {
      ...typography.body2,
      color: colors.textSecondary,
      marginBottom: 12,
    },
    serviceFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    servicePrice: {
      ...typography.h4,
      color: colors.primary,
    },
    viewButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    viewButtonText: {
      ...typography.button,
      color: colors.primary,
      marginRight: 4,
    },
    emergencyBadge: {
      backgroundColor: colors.error,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      marginBottom: 8,
      alignSelf: 'flex-start',
    },
    emergencyText: {
      ...typography.caption,
      color: 'white',
      fontSize: 10,
    },
  });

  const services: Service[] = [
    {
      id: '1',
      nameKey: 'emergencyJumpStart',
      descriptionKey: 'emergencyJumpStartDesc',
      price: 'RM 149',
      route: '/services/jump-start',
    },
    {
      id: '2',
      nameKey: 'emergencyFuelDelivery',
      descriptionKey: 'emergencyFuelDeliveryDesc',
      price: 'RM 169',
      route: '/services/fuel-delivery',
    },
    {
      id: '3',
      nameKey: 'roadsideAssistance',
      descriptionKey: 'roadsideAssistanceDesc',
      price: 'RM 199',
      route: '/emergency',
    },
    {
      id: '4',
      nameKey: 'emergencyTireChange',
      descriptionKey: 'emergencyTireChangeDesc',
      price: 'RM 179',
      route: '/services/emergency-tire',
    },
    {
      id: '5',
      nameKey: 'lockoutService',
      descriptionKey: 'lockoutServiceDesc',
      price: 'RM 129',
      route: '/services/lockout',
    },
  ];

  const renderServiceItem = ({ item }: { item: Service }) => (
    <Pressable 
      style={styles.serviceItem}
      onPress={() => router.push(item.route)}
    >
      <View style={styles.emergencyBadge}>
        <Text style={styles.emergencyText}>24/7 {t('emergency').toUpperCase()}</Text>
      </View>
      <Text style={styles.serviceName}>{t(item.nameKey as any)}</Text>
      <Text style={styles.serviceDescription}>{t(item.descriptionKey as any)}</Text>
      <View style={styles.serviceFooter}>
        <Text style={styles.servicePrice}>{item.price}</Text>
        <Pressable style={styles.viewButton}>
          <Text style={styles.viewButtonText}>{t('viewDetails')}</Text>
          <ArrowRight size={20} color={colors.primary} />
        </Pressable>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>{t('emergencyServices')}</Text>
      </View>
      
      <FlatList
        data={services}
        renderItem={renderServiceItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.content}
      />
    </SafeAreaView>
  );
}