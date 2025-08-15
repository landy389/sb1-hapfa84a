import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, FlatList } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { typography } from '@/constants/Typography';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, Bell, TriangleAlert as AlertTriangle, Droplet, Gauge, Star, Clock, Calendar, Car, Wrench, Zap, Fuel, Battery, Bot } from 'lucide-react-native';
import ServiceCard from '@/components/ServiceCard';
import LocationBar from '@/components/LocationBar';
import ChatWidget from '@/components/ChatWidget';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const router = useRouter();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingBottom: 16,
    },
    header: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 8,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    greeting: {
      ...typography.h4,
      color: colors.text,
      marginBottom: 4,
    },
    subtitle: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    notificationButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.card,
    },
    notificationDot: {
      position: 'absolute',
      top: 10,
      right: 13,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.notification,
    },
    section: {
      marginTop: 24,
      paddingHorizontal: 16,
    },
    sectionHeader: {
      ...typography.h5,
      color: colors.text,
      marginBottom: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    sectionTitle: {
      ...typography.h5,
      color: colors.text,
    },
    seeAllButton: {
      ...typography.button,
      color: colors.primary,
      fontSize: 12,
    },
    sosButton: {
      backgroundColor: colors.error,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 16,
      borderRadius: 12,
      marginHorizontal: 16,
      marginVertical: 24,
    },
    sosText: {
      ...typography.button,
      color: 'white',
      marginLeft: 8,
    },
    serviceCardContainer: {
      marginRight: 12,
      width: 140,
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    serviceCardIcon: {
      width: 48,
      height: 48,
      borderRadius: 12,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 12,
    },
    serviceCardTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
    },
    serviceCardDescription: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    popularServicesContainer: {
      marginTop: 24,
    },
    popularServiceItem: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    popularServiceIcon: {
      width: 56,
      height: 56,
      borderRadius: 12,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    popularServiceContent: {
      flex: 1,
    },
    popularServiceTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
    },
    popularServiceDescription: {
      ...typography.caption,
      color: colors.textSecondary,
      marginBottom: 8,
    },
    popularServiceMeta: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    popularServiceRating: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 16,
    },
    popularServiceRatingText: {
      ...typography.caption,
      color: colors.textSecondary,
      marginLeft: 4,
    },
    popularServiceTime: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    popularServiceTimeText: {
      ...typography.caption,
      color: colors.textSecondary,
      marginLeft: 4,
    },
    vehicleStatusContainer: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    vehicleStatusHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    vehicleName: {
      ...typography.subtitle1,
      color: colors.text,
    },
    viewAllButton: {
      ...typography.button,
      color: colors.primary,
    },
    statusItemsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    statusItem: {
      alignItems: 'center',
    },
    statusValue: {
      ...typography.h4,
      color: colors.text,
      marginTop: 8,
    },
    statusLabel: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    mapContainer: {
      height: 180,
      borderRadius: 12,
      overflow: 'hidden',
      marginBottom: 24,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    map: {
      width: '100%',
      height: '100%',
    },
    upcomingBookingsContainer: {
      marginTop: 24,
    },
    bookingItem: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginRight: 16,
      width: 280,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    bookingHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    bookingIcon: {
      width: 40,
      height: 40,
      borderRadius: 8,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    bookingContent: {
      flex: 1,
    },
    bookingTitle: {
      ...typography.subtitle1,
      color: colors.text,
    },
    bookingProvider: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    bookingDetails: {
      marginTop: 8,
    },
    bookingDetail: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 6,
    },
    bookingDetailText: {
      ...typography.caption,
      color: colors.textSecondary,
      marginLeft: 6,
    },
    bookingButton: {
      backgroundColor: colors.primary,
      borderRadius: 8,
      paddingVertical: 8,
      paddingHorizontal: 12,
      alignSelf: 'flex-start',
      marginTop: 8,
    },
    bookingButtonText: {
      ...typography.button,
      color: 'white',
      fontSize: 12,
    },
  });

  // Quick service shortcuts data
  const quickServices = [
    {
      id: '1',
      title: t('tirePressureService'),
      description: t('tirePressureDesc'),
      icon: 'tire-repair',
      iconComponent: <Gauge size={24} color={colors.primary} />,
      route: '/services/tire-pressure'
    },
    {
      id: '2',
      title: t('oilChangeService'),
      description: t('oilChangeDesc'),
      icon: 'oil-change',
      iconComponent: <Droplet size={24} color={colors.primary} />,
      route: '/services/oil-change'
    },
    {
      id: '3',
      title: t('batteryChangeService'),
      description: t('batteryChangeDesc'),
      icon: 'battery-change',
      iconComponent: <Battery size={24} color={colors.primary} />,
      route: '/services/battery-change'
    },
    {
      id: '4',
      title: t('fuelDeliveryService'),
      description: t('fuelDeliveryDesc'),
      icon: 'fuel-delivery',
      iconComponent: <Fuel size={24} color={colors.primary} />,
      route: '/services/fuel-delivery'
    },
    {
      id: '5',
      title: t('emergencyJumpStart'),
      description: t('emergencyJumpStartDesc'),
      icon: 'jump-start',
      iconComponent: <Zap size={24} color={colors.primary} />,
      route: '/services/jump-start'
    },
    {
      id: '6',
      title: t('inspectionService'),
      description: t('inspectionDesc'),
      icon: 'inspection',
      iconComponent: <Wrench size={24} color={colors.primary} />,
      route: '/services/inspection'
    },
  ];

  // Popular services data
  const popularServices = [
    {
      id: '1',
      title: t('standardOilChange'),
      description: t('standardOilChangeDesc'),
      icon: <Droplet size={24} color={colors.primary} />,
      rating: 4.9,
      time: '45 min',
      route: '/services/oil-change'
    },
    {
      id: '2',
      title: t('tireRotationPressure'),
      description: t('tireRotationPressureDesc'),
      icon: <Gauge size={24} color={colors.primary} />,
      rating: 4.8,
      time: '30 min',
      route: '/services/tire-pressure'
    },
    {
      id: '3',
      title: t('carBatteryReplacement'),
      description: t('carBatteryReplacementDesc'),
      icon: <Battery size={24} color={colors.primary} />,
      rating: 4.7,
      time: '60 min',
      route: '/services/battery-change'
    }
  ];

  // Upcoming bookings data
  const upcomingBookings = [
    {
      id: '1',
      title: 'Oil Change Service',
      provider: 'Mike\'s Mobile Mechanics',
      date: 'Today',
      time: '2:30 PM',
      location: 'Home Address',
      icon: <Droplet size={20} color={colors.primary} />,
      route: '/bookings/1'
    },
    {
      id: '2',
      title: 'Doctor Home Visit',
      provider: 'HealthCare Plus',
      date: 'Tomorrow',
      time: '10:00 AM',
      location: 'Home Address',
      icon: <Car size={20} color={colors.primary} />,
      route: '/bookings/2'
    }
  ];

  // Render quick service item
  const renderQuickServiceItem = ({ item }: { item: typeof quickServices[0] }) => (
    <Pressable 
      style={styles.serviceCardContainer}
      onPress={() => router.push(item.route)}
    >
      <View style={styles.serviceCardIcon}>
        {item.iconComponent}
      </View>
      <Text style={styles.serviceCardTitle}>{item.title}</Text>
      <Text style={styles.serviceCardDescription}>{item.description}</Text>
    </Pressable>
  );

  // Render upcoming booking item
  const renderUpcomingBookingItem = ({ item }: { item: typeof upcomingBookings[0] }) => (
    <Pressable 
      style={styles.bookingItem}
      onPress={() => router.push(item.route)}
    >
      <View style={styles.bookingHeader}>
        <View style={styles.bookingIcon}>
          {item.icon}
        </View>
        <View style={styles.bookingContent}>
          <Text style={styles.bookingTitle}>{item.title}</Text>
          <Text style={styles.bookingProvider}>{item.provider}</Text>
        </View>
      </View>
      
      <View style={styles.bookingDetails}>
        <View style={styles.bookingDetail}>
          <Calendar size={14} color={colors.textSecondary} />
          <Text style={styles.bookingDetailText}>{item.date}</Text>
        </View>
        <View style={styles.bookingDetail}>
          <Clock size={14} color={colors.textSecondary} />
          <Text style={styles.bookingDetailText}>{item.time}</Text>
        </View>
        <View style={styles.bookingDetail}>
          <MapPin size={14} color={colors.textSecondary} />
          <Text style={styles.bookingDetailText}>{item.location}</Text>
        </View>
      </View>
      
      <Pressable 
        style={styles.bookingButton}
        onPress={() => router.push(item.route)}
      >
        <Text style={styles.bookingButtonText}>{t('viewDetails')}</Text>
      </Pressable>
    </Pressable>
  );
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{t('hello')}</Text>
            <Text style={styles.subtitle}>{t('howCanWeHelp')}</Text>
          </View>
          <Pressable style={styles.notificationButton}>
            <Bell size={20} color={colors.text} />
            <View style={styles.notificationDot} />
          </Pressable>
        </View>

        <LocationBar />

        <Pressable style={styles.sosButton} onPress={() => router.push('/emergency')}>
          <AlertTriangle size={20} color="white" />
          <Text style={styles.sosText}>{t('emergencyAssistance')}</Text>
        </Pressable>

        <Pressable 
          style={[styles.sosButton, { backgroundColor: colors.primary, marginVertical: 12 }]}
          onPress={() => router.push('/chat')}
        >
          <Bot size={20} color="white" />
          <Text style={styles.sosText}>Ask AI Assistant</Text>
        </Pressable>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('quickServices')}</Text>
            <Pressable onPress={() => router.push('/(tabs)/services')}>
              <Text style={styles.seeAllButton}>{t('seeAll')}</Text>
            </Pressable>
          </View>
          <FlatList
            data={quickServices}
            renderItem={renderQuickServiceItem}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 16 }}
          />
        </View>

        <View style={[styles.section, styles.vehicleStatusContainer]}>
          <View style={styles.vehicleStatusHeader}>
            <Text style={styles.vehicleName}>2019 Toyota Camry</Text>
            <Pressable onPress={() => router.push('/vehicles')}>
              <Text style={styles.viewAllButton}>{t('viewDetails')}</Text>
            </Pressable>
          </View>
          <View style={styles.statusItemsContainer}>
            <View style={styles.statusItem}>
              <Droplet size={24} color={colors.primary} />
              <Text style={styles.statusValue}>78%</Text>
              <Text style={styles.statusLabel}>{t('oilLevel')}</Text>
            </View>
            <View style={styles.statusItem}>
              <Gauge size={24} color={colors.secondary} />
              <Text style={styles.statusValue}>32 PSI</Text>
              <Text style={styles.statusLabel}>{t('tirePressure')}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, styles.upcomingBookingsContainer]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('upcomingBookings')}</Text>
            <Pressable onPress={() => router.push('/(tabs)/bookings')}>
              <Text style={styles.seeAllButton}>{t('seeAll')}</Text>
            </Pressable>
          </View>
          <FlatList
            data={upcomingBookings}
            renderItem={renderUpcomingBookingItem}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 16 }}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('popularServices')}</Text>
            <Pressable onPress={() => router.push('/(tabs)/services')}>
              <Text style={styles.seeAllButton}>{t('seeAll')}</Text>
            </Pressable>
          </View>
          
          {popularServices.map(service => (
            <Pressable 
              key={service.id}
              style={styles.popularServiceItem}
              onPress={() => router.push(service.route)}
            >
              <View style={styles.popularServiceIcon}>
                {service.icon}
              </View>
              <View style={styles.popularServiceContent}>
                <Text style={styles.popularServiceTitle}>{service.title}</Text>
                <Text style={styles.popularServiceDescription}>{service.description}</Text>
                <View style={styles.popularServiceMeta}>
                  <View style={styles.popularServiceRating}>
                    <Star size={14} color={colors.secondary} />
                    <Text style={styles.popularServiceRatingText}>{service.rating}</Text>
                  </View>
                  <View style={styles.popularServiceTime}>
                    <Clock size={14} color={colors.textSecondary} />
                    <Text style={styles.popularServiceTimeText}>{service.time}</Text>
                  </View>
                </View>
              </View>
            </Pressable>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('nearbyServiceProviders')}</Text>
            <Pressable onPress={() => router.push('/(tabs)/services')}>
              <Text style={styles.seeAllButton}>{t('viewMap')}</Text>
            </Pressable>
          </View>
          <View style={styles.mapContainer}>
            <Image 
              source={{ uri: 'https://images.pexels.com/photos/4386442/pexels-photo-4386442.jpeg' }} 
              style={styles.map}
              resizeMode="cover"
            />
          </View>
        </View>
      </ScrollView>
      <ChatWidget />
    </SafeAreaView>
  );
}