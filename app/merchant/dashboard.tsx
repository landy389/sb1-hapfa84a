import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, DollarSign, Star, TrendingUp, Users, MapPin, Building, Settings, Bell, Plus, CircleCheck as CheckCircle, Clock, ChartBar as BarChart3, Phone, MessageSquare, UserCheck, Package } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function MerchantDashboard() {
  const { colors } = useTheme();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'analytics'>('overview');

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
    companyLogo: {
      width: 48,
      height: 48,
      borderRadius: 8,
      marginRight: 12,
    },
    headerInfo: {
      flex: 1,
    },
    companyName: {
      ...typography.subtitle1,
      color: colors.text,
    },
    role: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    verificationBadge: {
      backgroundColor: colors.success,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      marginRight: 8,
    },
    verificationText: {
      ...typography.caption,
      color: 'white',
      fontSize: 10,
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
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    statCard: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    statHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    statIcon: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
    },
    statTrend: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    trendText: {
      ...typography.caption,
      color: colors.success,
      marginLeft: 4,
    },
    statValue: {
      ...typography.h3,
      color: colors.text,
      marginBottom: 4,
    },
    statLabel: {
      ...typography.caption,
      color: colors.textSecondary,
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
    { 
      icon: <DollarSign size={16} color={colors.primary} />, 
      value: 'RM 12,450', 
      label: 'Monthly Revenue',
      trend: '+12%'
    },
    { 
      icon: <Users size={16} color={colors.primary} />, 
      value: '156', 
      label: 'Total Customers',
      trend: '+8%'
    },
    { 
      icon: <CheckCircle size={16} color={colors.primary} />, 
      value: '89', 
      label: 'Jobs Completed',
      trend: '+15%'
    },
    { 
      icon: <Star size={16} color={colors.primary} />, 
      value: '4.8', 
      label: 'Average Rating',
      trend: '+0.2'
    },
  ];

  const recentBookings = [
    {
      id: '1',
      service: 'Premium Car Wash',
      customer: 'Emily Chen',
      date: 'Today',
      time: '3:00 PM',
      location: '789 Pine St',
      amount: 'RM 159',
      status: 'confirmed',
      assignedTo: 'Team A'
    },
    {
      id: '2',
      service: 'Car Detailing',
      customer: 'Michael Wong',
      date: 'Tomorrow',
      time: '9:00 AM',
      location: '321 Elm St',
      amount: 'RM 399',
      status: 'pending',
      assignedTo: 'Unassigned'
    },
    {
      id: '3',
      service: 'Oil Change',
      customer: 'David Kim',
      date: 'Dec 20',
      time: '11:00 AM',
      location: '654 Oak Ave',
      amount: 'RM 249',
      status: 'confirmed',
      assignedTo: 'Team B'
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
          <UserCheck size={16} color={colors.textSecondary} style={styles.detailIcon} />
          <Text style={styles.detailText}>Assigned to: {booking.assignedTo}</Text>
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
        <Pressable style={[styles.bookingButton, styles.primaryBookingButton]}>
          <Text style={[styles.bookingButtonText, styles.primaryButtonText]}>
            {booking.status === 'confirmed' ? 'Manage' : 'Accept'}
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
            <View style={styles.statHeader}>
              <View style={styles.statIcon}>
                {stat.icon}
              </View>
              <View style={styles.statTrend}>
                <TrendingUp size={12} color={colors.success} />
                <Text style={styles.trendText}>{stat.trend}</Text>
              </View>
            </View>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.quickActions}>
        <Pressable 
          style={styles.actionButton}
          onPress={() => router.push('/merchant/team')}
        >
          <Users size={24} color="white" style={styles.actionIcon} />
          <Text style={styles.actionText}>Manage Team</Text>
        </Pressable>
        <Pressable 
          style={[styles.actionButton, styles.secondaryAction]}
          onPress={() => router.push('/merchant/services')}
        >
          <Package size={24} color={colors.text} style={styles.actionIcon} />
          <Text style={[styles.actionText, styles.secondaryActionText]}>Services</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Recent Bookings</Text>
      {recentBookings.length > 0 ? (
        recentBookings.map(renderBookingCard)
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No recent bookings</Text>
          <Text style={[styles.emptyText, { fontSize: 14, marginBottom: 16 }]}>
            Set up your services to start receiving bookings
          </Text>
          <Pressable 
            style={styles.emptyButton}
            onPress={() => router.push('/merchant/services')}
          >
            <Text style={styles.emptyButtonText}>Set Up Services</Text>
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
      <Text style={styles.sectionTitle}>All Bookings</Text>
      {recentBookings.map(renderBookingCard)}
    </>
  );

  const renderAnalytics = () => (
    <View style={styles.emptyState}>
      <BarChart3 size={48} color={colors.textSecondary} />
      <Text style={styles.emptyText}>Analytics Dashboard</Text>
      <Text style={[styles.emptyText, { fontSize: 14 }]}>
        Track performance, revenue, and customer insights
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={{ uri: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg' }}
            style={styles.companyLogo}
          />
          <View style={styles.headerInfo}>
            <Text style={styles.companyName}>AutoCare Solutions</Text>
            <Text style={styles.role}>Merchant • Automotive Services</Text>
          </View>
        </View>
        
        <View style={styles.verificationBadge}>
          <Text style={styles.verificationText}>VERIFIED</Text>
        </View>
        
        <View style={styles.headerActions}>
          <Pressable style={styles.headerButton}>
            <Bell size={20} color={colors.text} />
            <View style={styles.notificationDot} />
          </Pressable>
          <Pressable 
            style={styles.headerButton}
            onPress={() => router.push('/merchant/settings')}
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
            Bookings
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'analytics' && styles.activeTab]}
          onPress={() => setActiveTab('analytics')}
        >
          <Text style={[styles.tabText, activeTab === 'analytics' && styles.activeTabText]}>
            Analytics
          </Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'bookings' && renderBookings()}
        {activeTab === 'analytics' && renderAnalytics()}
      </ScrollView>
    </SafeAreaView>
  );
}