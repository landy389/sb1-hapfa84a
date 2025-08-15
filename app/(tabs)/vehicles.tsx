import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, TriangleAlert as AlertTriangle, Check, MoveVertical as MoreVertical, Car, Stethoscope, Pill, FileText, Calendar } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  image: string;
  status: 'good' | 'warning' | 'attention';
}

interface HealthRecord {
  id: string;
  type: string;
  title: string;
  date: string;
  provider: string;
  status: 'completed' | 'upcoming';
  image: string;
}

type RecordType = 'vehicles' | 'health';

export default function MyRecordScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<RecordType>('vehicles');

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 8,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    title: {
      ...typography.h3,
      color: colors.text,
    },
    addButton: {
      backgroundColor: colors.primary,
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    tabs: {
      flexDirection: 'row',
      paddingHorizontal: 16,
      marginTop: 16,
      marginBottom: 24,
    },
    tab: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 20,
      marginRight: 12,
    },
    activeTab: {
      backgroundColor: colors.primary,
    },
    tabText: {
      ...typography.button,
      color: colors.textSecondary,
    },
    activeTabText: {
      color: 'white',
    },
    vehicleItem: {
      backgroundColor: colors.card,
      borderRadius: 12,
      marginHorizontal: 16,
      marginBottom: 16,
      overflow: 'hidden',
    },
    healthRecordItem: {
      backgroundColor: colors.card,
      borderRadius: 12,
      marginHorizontal: 16,
      marginBottom: 16,
      padding: 16,
    },
    healthRecordHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    healthRecordIcon: {
      width: 48,
      height: 48,
      borderRadius: 12,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    healthRecordInfo: {
      flex: 1,
    },
    healthRecordTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
    },
    healthRecordProvider: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    healthRecordDetails: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    healthRecordDate: {
      ...typography.caption,
      color: colors.textSecondary,
      marginLeft: 8,
      flex: 1,
    },
    healthRecordStatus: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      backgroundColor: colors.primaryLight,
    },
    healthRecordStatusText: {
      ...typography.caption,
      color: colors.primary,
      fontSize: 10,
    },
    completedStatus: {
      backgroundColor: colors.success + '20',
    },
    completedStatusText: {
      color: colors.success,
    },
    upcomingStatus: {
      backgroundColor: colors.primary + '20',
    },
    upcomingStatusText: {
      color: colors.primary,
    },
    healthRecordActions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 16,
      paddingTop: 16,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    healthRecordButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    healthRecordButtonText: {
      ...typography.button,
      color: colors.primary,
      marginLeft: 8,
    },
    vehicleImage: {
      width: '100%',
      height: 160,
    },
    statusIndicator: {
      position: 'absolute',
      top: 12,
      right: 12,
      borderRadius: 12,
      width: 24,
      height: 24,
      justifyContent: 'center',
      alignItems: 'center',
    },
    vehicleDetails: {
      padding: 16,
    },
    vehicleHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 4,
    },
    vehicleName: {
      ...typography.h4,
      color: colors.text,
    },
    menuButton: {
      width: 32,
      height: 32,
      justifyContent: 'center',
      alignItems: 'center',
    },
    licensePlate: {
      ...typography.body2,
      color: colors.textSecondary,
      marginBottom: 8,
    },
    maintenanceInfo: {
      marginTop: 8,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    maintenanceItem: {
      flex: 1,
      borderRightWidth: 1,
      borderRightColor: colors.border,
      paddingHorizontal: 8,
    },
    lastItem: {
      borderRightWidth: 0,
    },
    maintenanceLabel: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    maintenanceValue: {
      ...typography.subtitle1,
      color: colors.text,
      marginTop: 4,
    },
    buttonsContainer: {
      flexDirection: 'row',
      marginTop: 16,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: 16,
    },
    vehicleButton: {
      flex: 1,
      paddingVertical: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonText: {
      ...typography.button,
      color: colors.primary,
    },
    separator: {
      width: 1,
      backgroundColor: colors.border,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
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

  const getRecordTypeIcon = (type: string) => {
    switch (type) {
      case 'medical':
        return <Stethoscope size={24} color={colors.primary} />;
      case 'dental':
        return <Pill size={24} color={colors.primary} />;
      case 'vaccination':
        return <FileText size={24} color={colors.primary} />;
      default:
        return <Stethoscope size={24} color={colors.primary} />;
    }
  };

  const getStatusColor = (status: Vehicle['status']) => {
    switch (status) {
      case 'good':
        return colors.success;
      case 'warning':
        return colors.warning;
      case 'attention':
        return colors.error;
      default:
        return colors.success;
    }
  };

  const getStatusIcon = (status: Vehicle['status']) => {
    switch (status) {
      case 'good':
        return <Check size={16} color="white" />;
      case 'warning':
      case 'attention':
        return <AlertTriangle size={16} color="white" />;
      default:
        return <Check size={16} color="white" />;
    }
  };

  const healthRecords: HealthRecord[] = [
    {
      id: '1',
      type: 'medical',
      title: 'General Health Checkup',
      date: 'October 15, 2025',
      provider: 'HealthCare Plus',
      status: 'upcoming',
      image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg'
    },
    {
      id: '2',
      type: 'dental',
      title: 'Dental Cleaning',
      date: 'September 28, 2025',
      provider: 'Smile Dental Care',
      status: 'completed',
      image: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg'
    },
    {
      id: '3',
      type: 'vaccination',
      title: 'Flu Vaccination',
      date: 'September 10, 2025',
      provider: 'City Clinic',
      status: 'completed',
      image: 'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg'
    },
  ];

  const mockVehicles: Vehicle[] = [
    {
      id: '1',
      make: 'Toyota',
      model: 'Camry',
      year: 2019,
      licensePlate: 'ABC1234',
      image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg',
      status: 'good',
    },
    {
      id: '2',
      make: 'Honda',
      model: 'Civic',
      year: 2020,
      licensePlate: 'XYZ5678',
      image: 'https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg',
      status: 'warning',
    },
  ];

  const renderVehicleItem = ({ item }: { item: Vehicle }) => (
    <Pressable 
      style={styles.vehicleItem}
      onPress={() => router.push(`/vehicles/${item.id}`)}
    >
      <Image 
        source={{ uri: item.image }} 
        style={styles.vehicleImage}
        resizeMode="cover"
      />
      <View 
        style={[
          styles.statusIndicator, 
          { backgroundColor: getStatusColor(item.status) }
        ]}
      >
        {getStatusIcon(item.status)}
      </View>
      
      <View style={styles.vehicleDetails}>
        <View style={styles.vehicleHeader}>
          <Text style={styles.vehicleName}>{item.year} {item.make} {item.model}</Text>
          <Pressable style={styles.menuButton}>
            <MoreVertical size={20} color={colors.textSecondary} />
          </Pressable>
        </View>
        <Text style={styles.licensePlate}>License: {item.licensePlate}</Text>
        
        <View style={styles.maintenanceInfo}>
          <View style={styles.maintenanceItem}>
            <Text style={styles.maintenanceLabel}>Oil Change</Text>
            <Text style={styles.maintenanceValue}>1,243 miles</Text>
          </View>
          <View style={styles.maintenanceItem}>
            <Text style={styles.maintenanceLabel}>Tire Rotation</Text>
            <Text style={styles.maintenanceValue}>4,321 miles</Text>
          </View>
          <View style={[styles.maintenanceItem, styles.lastItem]}>
            <Text style={styles.maintenanceLabel}>Inspection</Text>
            <Text style={styles.maintenanceValue}>3 months</Text>
          </View>
        </View>
        
        <View style={styles.buttonsContainer}>
          <Pressable 
            style={styles.vehicleButton}
            onPress={() => router.push(`/services/schedule/${item.id}`)}
          >
            <Text style={styles.buttonText}>Book Service</Text>
          </Pressable>
          <View style={styles.separator} />
          <Pressable 
            style={styles.vehicleButton}
            onPress={() => router.push(`/vehicles/${item.id}/history`)}
          >
            <Text style={styles.buttonText}>Service History</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );

  const renderHealthRecordItem = ({ item }: { item: HealthRecord }) => (
    <Pressable 
      style={styles.healthRecordItem}
      onPress={() => router.push(`/bookings/${item.id}`)}
    >
      <View style={styles.healthRecordHeader}>
        <View style={styles.healthRecordIcon}>
          {getRecordTypeIcon(item.type)}
        </View>
        <View style={styles.healthRecordInfo}>
          <Text style={styles.healthRecordTitle}>{item.title}</Text>
          <Text style={styles.healthRecordProvider}>{item.provider}</Text>
        </View>
      </View>
      
      <View style={styles.healthRecordDetails}>
        <Calendar size={16} color={colors.textSecondary} />
        <Text style={styles.healthRecordDate}>{item.date}</Text>
        <View style={[
          styles.healthRecordStatus,
          item.status === 'completed' ? styles.completedStatus : styles.upcomingStatus
        ]}>
          <Text style={[
            styles.healthRecordStatusText,
            item.status === 'completed' ? styles.completedStatusText : styles.upcomingStatusText
          ]}>
            {item.status.toUpperCase()}
          </Text>
        </View>
      </View>
      
      <View style={styles.healthRecordActions}>
        <Pressable 
          style={styles.healthRecordButton}
          onPress={() => router.push(`/bookings/${item.id}`)}
        >
          <FileText size={16} color={colors.primary} />
          <Text style={styles.healthRecordButtonText}>View Details</Text>
        </Pressable>
        
        {item.status === 'upcoming' && (
          <Pressable 
            style={styles.healthRecordButton}
            onPress={() => router.push(`/services/booking-confirmation`)}
          >
            <Calendar size={16} color={colors.primary} />
            <Text style={styles.healthRecordButtonText}>Reschedule</Text>
          </Pressable>
        )}
      </View>
    </Pressable>
  );

  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        {activeTab === 'vehicles' 
          ? "You haven't added any vehicles yet. Add your first vehicle to get started."
          : "You don't have any health records yet."}
      </Text>
      <Pressable 
        style={styles.emptyButton}
        onPress={() => activeTab === 'vehicles' 
          ? router.push('/vehicles/add')
          : router.push('/(tabs)/services')}
      >
        <Plus size={20} color="white" />
        <Text style={styles.emptyButtonText}>
          {activeTab === 'vehicles' ? 'Add Vehicle' : 'Book Health Service'}
        </Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Records</Text>
        <Pressable 
          style={styles.addButton}
          onPress={() => activeTab === 'vehicles' 
            ? router.push('/vehicles/add')
            : router.push('/(tabs)/services')}
        >
          <Plus size={24} color="white" />
        </Pressable>
      </View>

      <View style={styles.tabs}>
        <Pressable
          style={[styles.tab, activeTab === 'vehicles' && styles.activeTab]}
          onPress={() => setActiveTab('vehicles')}
        >
          <Text style={[styles.tabText, activeTab === 'vehicles' && styles.activeTabText]}>
            Vehicles
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'health' && styles.activeTab]}
          onPress={() => setActiveTab('health')}
        >
          <Text style={[styles.tabText, activeTab === 'health' && styles.activeTabText]}>
            Health
          </Text>
        </Pressable>
      </View>

      {activeTab === 'vehicles' ? (
        <FlatList
          data={mockVehicles}
          renderItem={renderVehicleItem}
          keyExtractor={item => item.id}
          ListEmptyComponent={renderEmptyComponent}
          contentContainerStyle={{ flexGrow: 1, paddingVertical: 16 }}
        />
      ) : (
        <FlatList
          data={healthRecords}
          renderItem={renderHealthRecordItem}
          keyExtractor={item => item.id}
          ListEmptyComponent={renderEmptyComponent}
          contentContainerStyle={{ flexGrow: 1, paddingVertical: 16 }}
        />
      )}
    </SafeAreaView>
  );
}