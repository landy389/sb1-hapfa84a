import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Switch } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Plus, CreditCard as Edit, Trash2, DollarSign, Clock, Star } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface HelperService {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: number;
  description: string;
  isActive: boolean;
}

export default function HelperServicesScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [services, setServices] = useState<HelperService[]>([
    {
      id: '1',
      name: 'Oil Change Service',
      category: 'Automotive',
      price: 249,
      duration: 45,
      description: 'Professional oil change with filter replacement',
      isActive: true
    },
    {
      id: '2',
      name: 'Hair Styling',
      category: 'Beauty',
      price: 149,
      duration: 60,
      description: 'Professional haircut and styling',
      isActive: true
    },
    {
      id: '3',
      name: 'Private Tutoring',
      category: 'Education',
      price: 199,
      duration: 90,
      description: 'One-on-one educational support',
      isActive: false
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
    serviceToggle: {
      marginLeft: 12,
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
    serviceActions: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
    actionButton: {
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 8,
      marginLeft: 8,
    },
    editButton: {
      backgroundColor: colors.primaryLight,
    },
    deleteButton: {
      backgroundColor: colors.error + '20',
    },
    actionButtonText: {
      ...typography.button,
      fontSize: 12,
    },
    editButtonText: {
      color: colors.primary,
    },
    deleteButtonText: {
      color: colors.error,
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

  const toggleServiceStatus = (serviceId: string) => {
    setServices(services.map(service => 
      service.id === serviceId 
        ? { ...service, isActive: !service.isActive }
        : service
    ));
  };

  const deleteService = (serviceId: string) => {
    setServices(services.filter(service => service.id !== serviceId));
  };

  const activeServices = services.filter(s => s.isActive).length;
  const totalEarnings = services.reduce((sum, s) => s.isActive ? sum + s.price : sum, 0);
  const avgRating = 4.9;

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>My Services</Text>
        <Pressable 
          style={styles.addButton}
          onPress={() => router.push('/helper/add-service')}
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
            <Text style={styles.statValue}>RM {totalEarnings}</Text>
            <Text style={styles.statLabel}>Potential</Text>
          </View>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Clock size={16} color={colors.primary} />
            </View>
            <Text style={styles.statValue}>{activeServices}</Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
        </View>

        {services.length > 0 ? (
          services.map(service => (
            <View key={service.id} style={styles.serviceCard}>
              <View style={styles.serviceHeader}>
                <Text style={styles.serviceName}>{service.name}</Text>
                <Switch
                  style={styles.serviceToggle}
                  value={service.isActive}
                  onValueChange={() => toggleServiceStatus(service.id)}
                  trackColor={{ false: colors.border, true: colors.primaryLight }}
                  thumbColor={service.isActive ? colors.primary : colors.textTertiary}
                />
              </View>
              
              <View style={styles.serviceInfo}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{service.category}</Text>
                </View>
                <View style={styles.priceContainer}>
                  <DollarSign size={14} color={colors.textSecondary} />
                  <Text style={styles.priceText}>RM {service.price}</Text>
                </View>
                <View style={styles.durationContainer}>
                  <Clock size={14} color={colors.textSecondary} />
                  <Text style={styles.durationText}>{service.duration}min</Text>
                </View>
              </View>
              
              <Text style={styles.serviceDescription}>{service.description}</Text>
              
              <View style={styles.serviceActions}>
                <Pressable 
                  style={[styles.actionButton, styles.editButton]}
                  onPress={() => router.push(`/helper/edit-service/${service.id}`)}
                >
                  <Edit size={16} color={colors.primary} />
                  <Text style={[styles.actionButtonText, styles.editButtonText]}>Edit</Text>
                </Pressable>
                <Pressable 
                  style={[styles.actionButton, styles.deleteButton]}
                  onPress={() => deleteService(service.id)}
                >
                  <Trash2 size={16} color={colors.error} />
                  <Text style={[styles.actionButtonText, styles.deleteButtonText]}>Delete</Text>
                </Pressable>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No services added yet</Text>
            <Text style={[styles.emptyText, { fontSize: 14, marginBottom: 16 }]}>
              Add your first service to start receiving bookings
            </Text>
            <Pressable 
              style={styles.emptyButton}
              onPress={() => router.push('/helper/add-service')}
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