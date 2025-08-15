import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, DollarSign, Star, TrendingUp, Clock, MapPin, User, Settings, Bell, Plus, CircleCheck as CheckCircle, CircleAlert as AlertCircle, Phone, MessageSquare, Navigation } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function HelperDashboard() {
  const { colors } = useTheme();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'earnings'>('overview');
  const [isAvailable, setIsAvailable] = useState(true);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      backgroundColor: colors.card,
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    avatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      marginRight: 12,
    },
    headerInfo: {
      flex: 1,
    },
    greeting: {
      ...typography.subtitle1,
      color: colors.text,
    },
    role: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    availabilityToggle: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.background,
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 6,
      marginRight: 8,
    },
    availabilityDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginRight: 6,
    },
    availableStatus: {
      backgroundColor: colors.success,
    },
    unavailableStatus: {
      backgroundColor: colors.error,
    },
    availabilityText: {
      ...typography.caption,
      color: colors.text,
    },
    headerActions: {
      flexDirection: 'row',
    },
    headerButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: 8,
    },
    notificationDot: {
      position: 'absolute',
      top: 8,
      right: 8,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.error,
    },
    tabs: {
      flexDirection: 'row',
      paddingHorizontal: 16,
      paddingVertical: 8,
      backgroundColor: colors.card,
    },
    tab: {
      flex: 1,
      paddingVertical: 12,
      alignItems: 'center',
    },
    activeTab: {
      borderBottomWidth: 2,
      borderBottomColor: colors.primary,
    },
    tabText: {
      ...typography.button,
      color: colors.textSecondary,
    },
    activeTabText: {
      color: colors.primary,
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
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
    },
    statValue: {
      ...typography.h3,
      color: colors.text,
      marginBottom: 4,
    },
    statLabel: {
      ...typography.caption,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    sectionTitle: {
      ...typography.h4,
      color: colors.text,
      marginBottom: 16,
    },
    quickActions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    actionButton: {
      flex: 1,
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 16,
      marginHorizontal: 4,
      alignItems: 'center',
    },
    secondaryAction: {
      backgroundColor: colors.card,
    },
    actionIcon: {
      marginBottom: 8,
    },
    actionText: {
      ...typography.button,
      color: 'white',
      textAlign: 'center',
    },
    secondaryActionText: {
      color: colors.text,
    },
    bookingCard: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    bookingHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    bookingTitle: {
      ...typography.subtitle1,
      color: colors.text,
    },
    statusBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    statusText: {
      ...typography.caption,
      color: 'white',
      fontSize: 10,
    },
    bookingDetails: {
      marginBottom: 12,
    },
    bookingDetail: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 6,
    },
    detailIcon: {
      marginRight: 8,
    },
    detailText: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    bookingActions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    bookingButton: {
      flex: 1,
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 8,
      alignItems: 'center',
      marginHorizontal: 4,
    },
    primaryBookingButton: {
      backgroundColor: colors.primary,
    },
    secondaryBookingButton: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
    },
    bookingButtonText: {
      ...typography.button,
      fontSize: 12,
    },
    primaryButtonText: {
      color: 'white',
    },
    secondaryButtonText: {
      color: colors.text,
    },
    emptyState: {
      alignItems: 'center',
      paddingVertical: 32,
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
    },
    emptyButtonText: {
      ...typography.button,
      color: 'white',
    },
    logoutButton: {
      backgroundColor: colors.error,
      borderRadius: 12,
      paddingVertical: 12,
      alignItems: 'center',
      marginTop: 24,
    },
    logoutButtonText: {
      ...typography.button,
      color: 'white',
    },
  });

  const stats = [
    { icon: <DollarSign size={20} color={colors.primary} />, value: 'RM 2,450', label: 'This Month' },
    { icon: <Star size={20} color={colors.primary} />, value: '4.9', label: 'Rating' },
    { icon: <CheckCircle size={20} color={colors.primary} />, value: '23', label: 'Completed' },
  ];

  const upcomingBookings = [
    {
      id: '1',
      service: 'Oil Change Service',
      customer: 'John Smith',
      date: 'Today',
      time: '2:30 PM',
      location: '123 Main St',
      amount: 'RM 249',
      status: 'confirmed'
    },
    {
      id: '2',
      service: 'Tire Pressure Check',
      customer: 'Sarah Johnson',
      date: 'Tomorrow',
      time: '10:00 AM',
      location: '456 Oak Ave',
      amount: 'RM 89',
      status: 'pending'
    },
    {
      id: '3',
      service: 'Hair Styling',
      customer: 'Lisa Wang',
      date: 'Dec 20',
      time: '1:00 PM',
      location: '789 Pine St',
      amount: 'RM 149',
      status: 'confirmed'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return colors.success;
      case 'pending':
        return colors.warning;
      case 'in_progress':
        return colors.secondary;
      default:
        return colors.textSecondary;
    }
  };

  const renderBookingCard = (booking: any) => (
    <View key={booking.id} style={styles.bookingCard}>
      <View style={styles.bookingHeader}>
        <Text style={styles.bookingTitle}>{booking.service}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(booking.status) }]}>
          <Text style={styles.statusText}>{booking.status.toUpperCase()}</Text>
        </View>
      </View>
      
      <View style={styles.bookingDetails}>
        <View style={styles.bookingDetail}>
          <User size={16} color={colors.textSecondary} style={styles.detailIcon} />
          <Text style={styles.detailText}>{booking.customer}</Text>
        </View>
        <View style={styles.bookingDetail}>
          <Calendar size={16} color={colors.textSecondary} style={styles.detailIcon} />
          <Text style={styles.detailText}>{booking.date} at {booking.time}</Text>
        </View>
        <View style={styles.bookingDetail}>
          <MapPin size={16} color={colors.textSecondary} style={styles.detailIcon} />
          <Text style={styles.detailText}>{booking.location}</Text>
        </View>
        <View style={styles.bookingDetail}>
          <DollarSign size={16} color={colors.textSecondary} style={styles.detailIcon} />
          <Text style={styles.detailText}>{booking.amount}</Text>
        </View>
      </View>
      
      <View style={styles.bookingActions}>
        <Pressable style={[styles.bookingButton, styles.secondaryBookingButton]}>
          <Phone size={16} color={colors.text} />
        </Pressable>
        <Pressable style={[styles.bookingButton, styles.secondaryBookingButton]}>
          <MessageSquare size={16} color={colors.text} />
        </Pressable>
        <Pressable style={[styles.bookingButton, styles.secondaryBookingButton]}>
          <Navigation size={16} color={colors.text} />
        </Pressable>
        <Pressable style={[styles.bookingButton, styles.primaryBookingButton]}>
          <Text style={[styles.bookingButtonText, styles.primaryButtonText]}>
            {booking.status === 'confirmed' ? 'Start Job' : 'Accept'}
          </Text>
        </Pressable>
      </View>
    </View>
  );

  const renderOverview = () => (
    <>
      <View style={styles.statsContainer}>
        {stats.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <View style={styles.statIcon}>
              {stat.icon}
            </View>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.quickActions}>
        <Pressable 
          style={styles.actionButton}
          onPress={() => setIsAvailable(!isAvailable)}
        >
          <Clock size={24} color="white" style={styles.actionIcon} />
          <Text style={styles.actionText}>
            {isAvailable ? 'Go Offline' : 'Go Online'}
          </Text>
        </Pressable>
        <Pressable 
          style={[styles.actionButton, styles.secondaryAction]}
          onPress={() => router.push('/helper/services')}
        >
          <Plus size={24} color={colors.text} style={styles.actionIcon} />
          <Text style={[styles.actionText, styles.secondaryActionText]}>My Services</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Upcoming Jobs</Text>
      {upcomingBookings.length > 0 ? (
        upcomingBookings.map(renderBookingCard)
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No upcoming jobs</Text>
          <Text style={[styles.emptyText, { fontSize: 14, marginBottom: 16 }]}>
            Make sure you're available to receive job requests
          </Text>
          <Pressable 
            style={styles.emptyButton}
            onPress={() => setIsAvailable(true)}
          >
            <Text style={styles.emptyButtonText}>Go Online</Text>
          </Pressable>
        </View>
      )}

      <Pressable 
        style={styles.logoutButton}
        onPress={() => router.replace('/auth')}
      >
        <Text style={styles.logoutButtonText}>Logout</Text>
      </Pressable>
    </>
  );

  const renderBookings = () => (
    <>
      <Text style={styles.sectionTitle}>All Jobs</Text>
      {upcomingBookings.map(renderBookingCard)}
    </>
  );

  const renderEarnings = () => (
    <View style={styles.emptyState}>
      <DollarSign size={48} color={colors.textSecondary} />
      <Text style={styles.emptyText}>Earnings tracking coming soon</Text>
      <Text style={[styles.emptyText, { fontSize: 14 }]}>
        Track your income, tips, and payment history
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={{ uri: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg' }}
            style={styles.avatar}
          />
          <View style={styles.headerInfo}>
            <Text style={styles.greeting}>Welcome back, Alex</Text>
            <Text style={styles.role}>Helper • Automotive & Beauty Specialist</Text>
          </View>
        </View>
        
        <Pressable 
          style={styles.availabilityToggle}
          onPress={() => setIsAvailable(!isAvailable)}
        >
          <View style={[
            styles.availabilityDot, 
            isAvailable ? styles.availableStatus : styles.unavailableStatus
          ]} />
          <Text style={styles.availabilityText}>
            {isAvailable ? 'Available' : 'Offline'}
          </Text>
        </Pressable>
        
        <View style={styles.headerActions}>
          <Pressable style={styles.headerButton}>
            <Bell size={20} color={colors.text} />
            <View style={styles.notificationDot} />
          </Pressable>
          <Pressable 
            style={styles.headerButton}
            onPress={() => router.push('/helper/settings')}
          >
            <Settings size={20} color={colors.text} />
          </Pressable>
        </View>
      </View>

      <View style={styles.tabs}>
        <Pressable
          style={[styles.tab, activeTab === 'overview' && styles.activeTab]}
          onPress={() => setActiveTab('overview')}
        >
          <Text style={[styles.tabText, activeTab === 'overview' && styles.activeTabText]}>
            Overview
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'bookings' && styles.activeTab]}
          onPress={() => setActiveTab('bookings')}
        >
          <Text style={[styles.tabText, activeTab === 'bookings' && styles.activeTabText]}>
            Jobs
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'earnings' && styles.activeTab]}
          onPress={() => setActiveTab('earnings')}
        >
          <Text style={[styles.tabText, activeTab === 'earnings' && styles.activeTabText]}>
            Earnings
          </Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'bookings' && renderBookings()}
        {activeTab === 'earnings' && renderEarnings()}
      </ScrollView>
    </SafeAreaView>
  );
}