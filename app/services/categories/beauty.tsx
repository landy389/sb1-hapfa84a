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

export default function BeautyCategory() {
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
  });

  const services: Service[] = [
    {
      id: '1',
      nameKey: 'hairStyling',
      descriptionKey: 'hairStylingDesc',
      price: 'RM 149',
      route: '/services/hair-styling',
    },
    {
      id: '2',
      nameKey: 'hairColoring',
      descriptionKey: 'hairColoringDesc',
      price: 'RM 249',
      route: '/services/hair-coloring',
    },
    {
      id: '3',
      nameKey: 'hairTreatment',
      descriptionKey: 'hairTreatmentDesc',
      price: 'RM 199',
      route: '/services/hair-treatment',
    },
    {
      id: '4',
      nameKey: 'manicurePedicure',
      descriptionKey: 'manicurePedicureDesc',
      price: 'RM 129',
      route: '/services/manicure-pedicure',
    },
    {
      id: '5',
      nameKey: 'facialTreatment',
      descriptionKey: 'facialTreatmentDesc',
      price: 'RM 179',
      route: '/services/facial-treatment',
    },
    {
      id: '6',
      nameKey: 'massage',
      descriptionKey: 'massageDesc',
      price: 'RM 199',
      route: '/services/massage',
    },
    {
      id: '7',
      nameKey: 'makeupService',
      descriptionKey: 'makeupServiceDesc',
      price: 'RM 159',
      route: '/services/makeup-service',
    },
    {
      id: '8',
      nameKey: 'spaPackage',
      descriptionKey: 'spaPackageDesc',
      price: 'RM 299',
      route: '/services/spa-package',
    },
    {
      id: '9',
      nameKey: 'waxingService',
      descriptionKey: 'waxingServiceDesc',
      price: 'RM 99',
      route: '/services/waxing-service',
    },
    {
      id: '10',
      nameKey: 'eyelashExtensions',
      descriptionKey: 'eyelashExtensionsDesc',
      price: 'RM 149',
      route: '/services/eyelash-extensions',
    },
    {
      id: '11',
      nameKey: 'skinCareConsultation',
      descriptionKey: 'skinCareConsultationDesc',
      price: 'RM 129',
      route: '/services/skin-care-consultation',
    },
    {
      id: '12',
      nameKey: 'hennaServices',
      descriptionKey: 'hennaServicesDesc',
      price: 'RM 129',
      route: '/services/henna-services',
    },
    {
      id: '13',
      nameKey: 'mensPremiumGrooming',
      descriptionKey: 'mensPremiumGroomingDesc',
      price: 'RM 149',
      route: '/services/mens-premium-grooming',
    },
  ];

  const renderServiceItem = ({ item }: { item: Service }) => (
    <Pressable 
      style={styles.serviceItem}
      onPress={() => router.push(item.route)}
    >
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
        <Text style={styles.title}>{t('beautyServices')}</Text>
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