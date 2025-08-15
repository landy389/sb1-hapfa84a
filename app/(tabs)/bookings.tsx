import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList, SectionList } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { typography } from '@/constants/Typography';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarDays, Clock, CircleCheck as CheckCircle, MapPin, ArrowRight, Car, Stethoscope, Banknote, DollarSign, User } from 'lucide-react-native';
import { useRouter } from 'expo-router';

type BookingStatus = 'upcoming' | 'active' | 'completed';
type ServiceCategory = 'automotive' | 'healthcare' | 'dental' | 'cash-delivery' | 'currency-exchange';

interface Booking {
  id: string;
  service: string;
  date: string;
  time: string;
  location: string;
  status: BookingStatus;
  provider: string;
  price: string;
  category: ServiceCategory;
  serviceType?: string;
}

interface BookingSection {
  title: string;
  data: Booking[];
}

export default function BookingsScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<BookingStatus>('upcoming');

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 8,
    },
    title: {
      ...typography.h2,
      color: colors.text,
      marginBottom: 8,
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
    },
    sectionHeader: {
      backgroundColor: colors.background,
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    sectionTitle: {
      ...typography.subtitle1,
      color: colors.text,
      fontWeight: '600',
    },
    bookingItem: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginHorizontal: 16,
      marginBottom: 16,
    },
    bookingHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    serviceName: {
      ...typography.subtitle1,
      color: colors.text,
      flex: 1,
      marginRight: 8,
    },
    statusContainer: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 4,
    },
    statusText: {
      ...typography.caption,
      color: 'white',
    },
    categoryBadge: {
      backgroundColor: colors.primaryLight,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 8,
      alignSelf: 'flex-start',
      marginBottom: 8,
    },
    categoryText: {
      ...typography.caption,
      color: colors.primary,
      fontSize: 10,
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    infoIcon: {
      marginRight: 8,
    },
    infoText: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    providerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    providerInfo: {
      flex: 1,
    },
    providerName: {
      ...typography.subtitle2,
      color: colors.text,
    },
    providerPrice: {
      ...typography.h5,
      color: colors.primary,
    },
    detailsButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    detailsText: {
      ...typography.button,
      color: colors.primary,
      marginRight: 4,
    },
  });

  const getStatusColor = (status: BookingStatus) => {
    switch (status) {
      case 'active':
        return colors.secondary;
      case 'completed':
        return colors.success;
      default:
        return colors.primary;
    }
  };

  const getCategoryIcon = (category: ServiceCategory) => {
    const iconSize = 16;
    const iconColor = colors.textSecondary;
    
    switch (category) {
      case 'healthcare':
        return <Stethoscope size={iconSize} color={iconColor} />;
      case 'dental':
        return <User size={iconSize} color={iconColor} />;
      case 'cash-delivery':
        return <Banknote size={iconSize} color={iconColor} />;
      case 'currency-exchange':
        return <DollarSign size={iconSize} color={iconColor} />;
      default:
        return <Car size={iconSize} color={iconColor} />;
    }
  };

  const getCategoryDisplayName = (category: ServiceCategory) => {
    switch (category) {
      case 'healthcare':
        return t('healthcare');
      case 'dental':
        return t('dental');
      case 'cash-delivery':
        return t('cashDelivery');
      case 'currency-exchange':
        return t('currencyExchange');
      case 'automotive':
        return 'Automotive';
      default:
        return 'Service';
    }
  };

  const mockBookings: Booking[] = [
    {
      id: '1',
      service: 'Oil Change Service',
      date: 'Today',
      time: '2:30 PM',
      location: 'Home Address',
      status: 'upcoming',
      provider: 'Mike\'s Mobile Mechanics',
      price: 'RM 249',
      category: 'automotive',
      serviceType: 'standard'
    },
    {
      id: '2',
      service: 'Doctor Home Visit',
      date: 'Tomorrow',
      time: '10:00 AM',
      location: 'Home Address',
      status: 'upcoming',
      provider: 'HealthCare Plus',
      price: 'RM 299',
      category: 'healthcare',
      serviceType: 'general'
    },
    {
      id: '3',
      service: 'Cash Delivery Service',
      date: 'October 5, 2025',
      time: '11:15 AM',
      location: 'Office Address',
      status: 'active',
      provider: 'SecureCash Delivery',
      price: 'RM 99',
      category: 'cash-delivery',
      serviceType: 'standard'
    },
    {
      id: '4',
      service: 'Dental Cleaning',
      date: 'September 28, 2025',
      time: '3:00 PM',
      location: 'Dental Clinic',
      status: 'completed',
      provider: 'Smile Dental Care',
      price: 'RM 299',
      category: 'dental',
      serviceType: 'standard'
    },
    {
      id: '5',
      service: 'Currency Exchange',
      date: 'September 25, 2025',
      time: '1:00 PM',
      location: 'Home Address',
      status: 'completed',
      provider: 'ForexExpress',
      price: 'RM 25',
      category: 'currency-exchange',
      serviceType: 'standard'
    },
    {
      id: '6',
      service: 'Tire Rotation & Balance',
      date: 'September 20, 2025',
      time: '9:00 AM',
      location: 'Office Parking',
      status: 'completed',
      provider: 'Wheels On Wheels',
      price: 'RM 189',
      category: 'automotive',
      serviceType: 'standard'
    },
  ];

  const filteredBookings = mockBookings.filter(booking => booking.status === activeTab);

  // Group bookings by category
  const groupedBookings = filteredBookings.reduce((acc, booking) => {
    const categoryName = getCategoryDisplayName(booking.category);
    const existingSection = acc.find(section => section.title === categoryName);
    
    if (existingSection) {
      existingSection.data.push(booking);
    } else {
      acc.push({
        title: categoryName,
        data: [booking]
      });
    }
    
    return acc;
  }, [] as BookingSection[]);

  // Sort sections by category priority
  const categoryOrder = ['automotive', 'healthcare', 'dental', 'cash-delivery', 'currency-exchange'];
  groupedBookings.sort((a, b) => {
    const aIndex = categoryOrder.findIndex(cat => getCategoryDisplayName(cat as ServiceCategory) === a.title);
    const bIndex = categoryOrder.findIndex(cat => getCategoryDisplayName(cat as ServiceCategory) === b.title);
    return aIndex - bIndex;
  });

  const renderBookingItem = ({ item }: { item: Booking }) => (
    <Pressable 
      style={styles.bookingItem}
      onPress={() => router.push(`/bookings/${item.id}`)}
    >
      <View style={styles.bookingHeader}>
        <Text style={styles.serviceName}>{item.service}</Text>
        <View style={[styles.statusContainer, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.categoryBadge}>
        <Text style={styles.categoryText}>{getCategoryDisplayName(item.category)}</Text>
      </View>

      <View style={styles.infoRow}>
        <CalendarDays style={styles.infoIcon} size={16} color={colors.textSecondary} />
        <Text style={styles.infoText}>{item.date}</Text>
      </View>
      
      <View style={styles.infoRow}>
        <Clock style={styles.infoIcon} size={16} color={colors.textSecondary} />
        <Text style={styles.infoText}>{item.time}</Text>
      </View>
      
      <View style={styles.infoRow}>
        <MapPin style={styles.infoIcon} size={16} color={colors.textSecondary} />
        <Text style={styles.infoText}>{item.location}</Text>
      </View>

      <View style={styles.providerContainer}>
        <View style={styles.providerInfo}>
          <Text style={styles.providerName}>{item.provider}</Text>
          <Text style={styles.providerPrice}>{item.price}</Text>
        </View>
        <Pressable style={styles.detailsButton}>
          <Text style={styles.detailsText}>Details</Text>
          <ArrowRight size={16} color={colors.primary} />
        </Pressable>
      </View>
    </Pressable>
  );

  const renderSectionHeader = ({ section }: { section: BookingSection }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{section.title}</Text>
    </View>
  );

  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        You don't have any {activeTab} bookings.
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
      </View>

      <View style={styles.tabs}>
        <Pressable
          style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>
            Upcoming
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'active' && styles.activeTab]}
          onPress={() => setActiveTab('active')}
        >
          <Text style={[styles.tabText, activeTab === 'active' && styles.activeTabText]}>
            Active
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'completed' && styles.activeTab]}
          onPress={() => setActiveTab('completed')}
        >
          <Text style={[styles.tabText, activeTab === 'completed' && styles.activeTabText]}>
            Completed
          </Text>
        </Pressable>
      </View>

      {groupedBookings.length > 0 ? (
        <SectionList
          sections={groupedBookings}
          renderItem={renderBookingItem}
          renderSectionHeader={renderSectionHeader}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: 16 }}
          stickySectionHeadersEnabled={false}
        />
      ) : (
        renderEmptyComponent()
      )}
    </SafeAreaView>
  );
}