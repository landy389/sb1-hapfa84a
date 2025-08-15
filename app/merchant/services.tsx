import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, FlatList } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Plus, Users, DollarSign, Clock, Star, Settings } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface MerchantService {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  duration: number;
  description: string;
  isActive: boolean;
  teamMembers: number;
  monthlyBookings: number;
}

export default function MerchantServicesScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [services, setServices] = useState<MerchantService[]>([
    {
      id: '1',
      name: 'Premium Car Wash',
      category: 'Automotive',
      basePrice: 159,
      duration: 90,
      description: 'Complete exterior and interior car wash service',
      isActive: true,
      teamMembers: 3,
      monthlyBookings: 45
    },
    {
      id: '2',
      name: 'Car Detailing & Wax',
      category: 'Automotive',
      basePrice: 399,
      duration: 240,
      description: 'Professional car detailing with premium wax coating',
      isActive: true,
      teamMembers: 2,
      monthlyBookings: 28
    },
    {
      id: '3',
      name: 'Oil Change Service',
      category: 'Automotive',
      basePrice: 249,
      duration: 45,
      description: 'Standard oil change with filter replacement',
      isActive: true,
      teamMembers: 4,
      monthlyBookings: 67
    }
  ]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      backgroundColor: colors.card,
    },
    backButton: {
      marginRight: 16,
    },
    title: {
      ...typography.h3,
      color: colors.text,
      flex: 1,
    },
    addButton: {
      backgroundColor: colors.primary,
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    content: {
      flex: 1,
      padding: 16,
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    statCard: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginHorizontal: 4,
      alignItems: 'center',
    },
    statIcon: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    statValue: {
      ...typography.h4,
      color: colors.text,
      marginBottom: 4,
    },
    statLabel: {
      ...typography.caption,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    serviceCard: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    serviceHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    serviceName: {
      ...typography.subtitle1,
      color: colors.text,
      flex: 1,
    },
    statusIndicator: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: colors.success,
    },
    inactiveStatus: {
      backgroundColor: colors.error,
    },
    serviceInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    categoryBadge: {
      backgroundColor: colors.primaryLight,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      marginRight: 12,
    },
    categoryText: {
      ...typography.caption,
      color: colors.primary,
      fontSize: 10,
    },
    priceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 12,
    },
    priceText: {
      ...typography.subtitle2,
      color: colors.text,
      marginLeft: 4,
    },
    durationContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    durationText: {
      ...typography.subtitle2,
      color: colors.text,
      marginLeft: 4,
    },
    serviceDescription: {
      ...typography.body2,
      color: colors.textSecondary,
      marginBottom: 12,
    },
    serviceMetrics: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 12,
    },
    metricItem: {
      flex: 1,
      alignItems: 'center',
    },
    metricValue: {
      ...typography.h5,
      color: colors.text,
    },
    metricLabel: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    serviceActions: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
    actionButton: {
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 8,
      marginLeft: 8,
      backgroundColor: colors.primaryLight,
    },
    actionButtonText: {
      ...typography.button,
      color: colors.primary,
      fontSize: 12,
    },
    emptyState: {
      alignItems: 'center',
      paddingVertical: 48,
    },
    emptyText: {
      ...typography.subtitle1,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: 16,
    },
    emptyButton: {
      backgroundColor: colors.primary,
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 24,
      flexDirection: 'row',
      alignItems: 'center',
    },
    emptyButtonText: {
      ...typography.button,
      color: 'white',
      marginLeft: 8,
    },
  });

  const totalServices = services.length;
  const activeServices = services.filter(s => s.isActive).length;
  const totalRevenue = services.reduce((sum, s) => sum + (s.basePrice * s.monthlyBookings), 0);
  const avgRating = 4.8;

  const renderServiceCard = ({ item }: { item: MerchantService }) => (
    <View style={styles.serviceCard}>
      <View style={styles.serviceHeader}>
        <Text style={styles.serviceName}>{item.name}</Text>
        <View style={[
          styles.statusIndicator,
          !item.isActive && styles.inactiveStatus
        ]} />
      </View>
      
      <View style={styles.serviceInfo}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
        <View style={styles.priceContainer}>
          <DollarSign size={14} color={colors.textSecondary} />
          <Text style={styles.priceText}>RM {item.basePrice}</Text>
        </View>
        <View style={styles.durationContainer}>
          <Clock size={14} color={colors.textSecondary} />
          <Text style={styles.durationText}>{item.duration}min</Text>
        </View>
      </View>
      
      <Text style={styles.serviceDescription}>{item.description}</Text>
      
      <View style={styles.serviceMetrics}>
        <View style={styles.metricItem}>
          <Text style={styles.metricValue}>{item.teamMembers}</Text>
          <Text style={styles.metricLabel}>Team Members</Text>
        </View>
        <View style={styles.metricItem}>
          <Text style={styles.metricValue}>{item.monthlyBookings}</Text>
          <Text style={styles.metricLabel}>Monthly Bookings</Text>
        </View>
        <View style={styles.metricItem}>
          <Text style={styles.metricValue}>RM {(item.basePrice * item.monthlyBookings).toLocaleString()}</Text>
          <Text style={styles.metricLabel}>Monthly Revenue</Text>
        </View>
      </View>
      
      <View style={styles.serviceActions}>
        <Pressable 
          style={styles.actionButton}
          onPress={() => router.push(`/merchant/edit-service/${item.id}`)}
        >
          <Text style={styles.actionButtonText}>Edit</Text>
        </Pressable>
        <Pressable 
          style={styles.actionButton}
          onPress={() => router.push(`/merchant/service-team/${item.id}`)}
        >
          <Text style={styles.actionButtonText}>Team</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>Company Services</Text>
        <Pressable 
          style={styles.addButton}
          onPress={() => router.push('/merchant/add-service')}
        >
          <Plus size={24} color="white" />
        </Pressable>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Star size={16} color={colors.primary} />
            </View>
            <Text style={styles.statValue}>{avgRating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <DollarSign size={16} color={colors.primary} />
            </View>
            <Text style={styles.statValue}>RM {totalRevenue.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Revenue</Text>
          </View>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Settings size={16} color={colors.primary} />
            </View>
            <Text style={styles.statValue}>{activeServices}/{totalServices}</Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
        </View>

        {services.length > 0 ? (
          <FlatList
            data={services}
            renderItem={renderServiceCard}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No services added yet</Text>
            <Text style={[styles.emptyText, { fontSize: 14, marginBottom: 16 }]}>
              Add your first service to start receiving bookings
            </Text>
            <Pressable 
              style={styles.emptyButton}
              onPress={() => router.push('/merchant/add-service')}
            >
              <Plus size={20} color="white" />
              <Text style={styles.emptyButtonText}>Add Service</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}