import React from 'react';
import { View, Text, StyleSheet, Pressable, Image, ScrollView } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { 
  ChevronLeft, 
  CalendarDays, 
  Clock, 
  MapPin, 
  Car, 
  User, 
  Phone, 
  MessageSquare, 
  Share, 
  Star,
  CircleCheck,
  CircleDollarSign
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BookingDetailsScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  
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
    card: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
    },
    serviceInfo: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
    },
    serviceTitle: {
      ...typography.h3,
      color: 'white',
      marginBottom: 8,
    },
    bookingId: {
      ...typography.caption,
      color: 'rgba(255, 255, 255, 0.8)',
    },
    statusPill: {
      position: 'absolute',
      top: 16,
      right: 16,
      backgroundColor: 'white',
      paddingVertical: 4,
      paddingHorizontal: 8,
      borderRadius: 12,
    },
    statusText: {
      ...typography.caption,
      color: colors.primary,
      fontWeight: 'bold',
    },
    sectionTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 12,
    },
    detailRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    lastDetailRow: {
      marginBottom: 0,
    },
    icon: {
      marginRight: 12,
    },
    detailText: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    mapContainer: {
      height: 160,
      borderRadius: 12,
      overflow: 'hidden',
      marginBottom: 16,
    },
    map: {
      width: '100%',
      height: '100%',
    },
    providerCard: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    providerAvatar: {
      width: 60,
      height: 60,
      borderRadius: 30,
      marginRight: 12,
    },
    providerInfo: {
      flex: 1,
    },
    providerName: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 2,
    },
    providerRating: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    providerRating: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    providerRatingText: {
      ...typography.caption,
      color: colors.textSecondary,
      marginLeft: 4,
    },
    actionButtons: {
      flexDirection: 'row',
      marginTop: 8,
    },
    actionButton: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    priceBreakdown: {
      marginTop: 8,
    },
    priceRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    priceLabel: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    priceValue: {
      ...typography.body2,
      color: colors.text,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: 8,
      marginTop: 8,
    },
    totalLabel: {
      ...typography.subtitle1,
      color: colors.text,
    },
    totalValue: {
      ...typography.h4,
      color: colors.primary,
    },
    paymentRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    paymentMethod: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    paymentIcon: {
      marginRight: 8,
    },
    paymentText: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    actionButtonsContainer: {
      flexDirection: 'row',
      marginTop: 16,
    },
    mainActionButton: {
      flex: 2,
      backgroundColor: colors.primary,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      marginRight: 12,
    },
    mainActionButtonText: {
      ...typography.button,
      color: 'white',
    },
    secondaryActionButton: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
    },
    secondaryActionButtonText: {
      ...typography.button,
      color: colors.text,
    },
    timeline: {
      marginVertical: 16,
    },
    timelineItem: {
      flexDirection: 'row',
      marginBottom: 16,
    },
    timelineDot: {
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: colors.primary,
      marginRight: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    timelineLine: {
      position: 'absolute',
      left: 10,
      top: 20,
      bottom: 0,
      width: 2,
      backgroundColor: colors.border,
    },
    timelineContent: {
      flex: 1,
    },
    timelineTitle: {
      ...typography.subtitle1,
      color: colors.text,
    },
    timelineTime: {
      ...typography.caption,
      color: colors.textSecondary,
      marginBottom: 4,
    },
    timelineDescription: {
      ...typography.body2,
      color: colors.textSecondary,
    },
  });

  // In a real app, you would fetch booking details based on the ID
  const booking = {
    id: id,
    service: 'Oil Change Service',
    status: 'upcoming',
    date: 'October 15, 2025',
    time: '2:30 PM',
    location: '123 Main Street, Anytown, CA 94123',
    vehicle: '2019 Toyota Camry',
    provider: {
      name: 'Mike\'s Mobile Mechanics',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/8942991/pexels-photo-8942991.jpeg'
    },
    price: {
      service: 209.99,
      materials: 40.00,
      tax: 25.00,
      total: 274.99
    },
    payment: 'Visa •••• 1234',
    timeline: [
      {
        title: 'Booking Confirmed',
        time: '10:15 AM',
        description: 'Your service request has been confirmed.',
        completed: true
      },
      {
        title: 'Technician Assigned',
        time: '10:30 AM',
        description: 'Mike from Mike\'s Mobile Mechanics will service your vehicle.',
        completed: true
      },
      {
        title: 'Service Scheduled',
        time: '2:30 PM',
        description: 'Technician will arrive at your location.',
        completed: false
      },
      {
        title: 'Service Completed',
        time: '',
        description: 'Oil change service completed successfully.',
        completed: false
      }
    ]
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>Booking Details</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.serviceInfo}>
          <Text style={styles.serviceTitle}>{booking.service}</Text>
          <Text style={styles.bookingId}>Booking ID: {booking.id}</Text>
          <View style={styles.statusPill}>
            <Text style={styles.statusText}>{booking.status.toUpperCase()}</Text>
          </View>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Booking Information</Text>
          
          <View style={styles.detailRow}>
            <CalendarDays size={20} color={colors.primary} style={styles.icon} />
            <Text style={styles.detailText}>{booking.date}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Clock size={20} color={colors.primary} style={styles.icon} />
            <Text style={styles.detailText}>{booking.time}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Car size={20} color={colors.primary} style={styles.icon} />
            <Text style={styles.detailText}>{booking.vehicle}</Text>
          </View>
          
          <View style={[styles.detailRow, styles.lastDetailRow]}>
            <MapPin size={20} color={colors.primary} style={styles.icon} />
            <Text style={styles.detailText}>{booking.location}</Text>
          </View>
        </View>
        
        <View style={styles.mapContainer}>
          <Image 
            source={{ uri: 'https://images.pexels.com/photos/4386442/pexels-photo-4386442.jpeg' }} 
            style={styles.map}
            resizeMode="cover"
          />
        </View>
        
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Service Timeline</Text>
          
          <View style={styles.timeline}>
            {booking.timeline.map((item, index) => (
              <View key={index} style={styles.timelineItem}>
                {index < booking.timeline.length - 1 && (
                  <View style={styles.timelineLine} />
                )}
                <View style={[
                  styles.timelineDot, 
                  !item.completed && { backgroundColor: colors.card, borderWidth: 2, borderColor: colors.primary }
                ]}>
                  {item.completed && <CircleCheck size={14} color="white" />}
                </View>
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineTitle}>{item.title}</Text>
                  {item.time && <Text style={styles.timelineTime}>{item.time}</Text>}
                  <Text style={styles.timelineDescription}>{item.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Service Provider</Text>
          
          <View style={styles.providerCard}>
            <Image 
              source={{ uri: booking.provider.image }}
              style={styles.providerAvatar}
            />
            <View style={styles.providerInfo}>
              <Text style={styles.providerName}>{booking.provider.name}</Text>
              <View style={styles.providerRating}>
                <Star size={14} color={colors.secondary} />
                <Text style={styles.providerRatingText}>
                  {booking.provider.rating} (124 reviews)
                </Text>
              </View>
              
              <View style={styles.actionButtons}>
                <Pressable style={styles.actionButton}>
                  <Phone size={16} color={colors.primary} />
                </Pressable>
                <Pressable style={styles.actionButton}>
                  <MessageSquare size={16} color={colors.primary} />
                </Pressable>
                <Pressable style={styles.actionButton}>
                  <Share size={16} color={colors.primary} />
                </Pressable>
              </View>
            </View>
          </View>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Price Details</Text>
          
          <View style={styles.priceBreakdown}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Service Fee</Text>
              <Text style={styles.priceValue}>RM {booking.price.service.toFixed(2)}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Materials</Text>
              <Text style={styles.priceValue}>RM {booking.price.materials.toFixed(2)}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Tax</Text>
              <Text style={styles.priceValue}>RM {booking.price.tax.toFixed(2)}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>RM {booking.price.total.toFixed(2)}</Text>
            </View>
          </View>
          
          <View style={styles.paymentRow}>
            <View style={styles.paymentMethod}>
              <CircleDollarSign size={20} color={colors.primary} style={styles.paymentIcon} />
              <Text style={styles.paymentText}>Paid with {booking.payment}</Text>
            </View>
            <Pressable>
              <Text style={{...typography.button, color: colors.primary}}>Receipt</Text>
            </Pressable>
          </View>
        </View>
        
        <View style={styles.actionButtonsContainer}>
          <Pressable 
            style={styles.mainActionButton}
            onPress={() => console.log('Reschedule')}
          >
            <Text style={styles.mainActionButtonText}>Reschedule</Text>
          </Pressable>
          <Pressable 
            style={styles.secondaryActionButton}
            onPress={() => console.log('Cancel')}
          >
            <Text style={styles.secondaryActionButtonText}>Cancel</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}