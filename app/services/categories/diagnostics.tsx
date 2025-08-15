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

export default function DiagnosticsCategory() {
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
      nameKey: 'basicVehicleInspection',
      descriptionKey: 'basicVehicleInspectionDesc',
      price: 'RM 379',
      route: '/services/inspection',
    },
    {
      id: '2',
      nameKey: 'engineDiagnosticScan',
      descriptionKey: 'engineDiagnosticScanDesc',
      price: 'RM 299',
      route: '/services/engine-diagnostic',
    },
    {
      id: '3',
      nameKey: 'transmissionDiagnostic',
      descriptionKey: 'transmissionDiagnosticDesc',
      price: 'RM 349',
      route: '/services/transmission-diagnostic',
    },
    {
      id: '4',
      nameKey: 'electricalSystemDiagnostic',
      descriptionKey: 'electricalSystemDiagnosticDesc',
      price: 'RM 279',
      route: '/services/electrical-diagnostic',
    },
    {
      id: '5',
      nameKey: 'airConditioningDiagnostic',
      descriptionKey: 'airConditioningDiagnosticDesc',
      price: 'RM 199',
      route: '/services/ac-diagnostic',
    },
    {
      id: '6',
      nameKey: 'prePurchaseInspection',
      descriptionKey: 'prePurchaseInspectionDesc',
      price: 'RM 449',
      route: '/services/inspection',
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
        <Text style={styles.title}>{t('diagnosticsServices')}</Text>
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