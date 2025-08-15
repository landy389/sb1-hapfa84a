import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, FlatList } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Plus, User, Star, Phone, MessageSquare, UserCheck, UserX } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  rating: number;
  totalJobs: number;
  isActive: boolean;
  avatar: string;
  phone: string;
}

export default function MerchantTeamScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Mike Johnson',
      role: 'Senior Technician',
      specialties: ['Oil Change', 'Battery Replacement', 'Diagnostics'],
      rating: 4.9,
      totalJobs: 156,
      isActive: true,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
      phone: '+60123456789'
    },
    {
      id: '2',
      name: 'Sarah Chen',
      role: 'Car Wash Specialist',
      specialties: ['Car Wash', 'Detailing', 'Interior Cleaning'],
      rating: 4.8,
      totalJobs: 89,
      isActive: true,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      phone: '+60123456790'
    },
    {
      id: '3',
      name: 'David Wong',
      role: 'Automotive Technician',
      specialties: ['Tire Service', 'Brake Repair', 'Engine Tune-up'],
      rating: 4.7,
      totalJobs: 134,
      isActive: false,
      avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg',
      phone: '+60123456791'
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
    memberCard: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    memberHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    memberAvatar: {
      width: 60,
      height: 60,
      borderRadius: 30,
      marginRight: 16,
    },
    memberInfo: {
      flex: 1,
    },
    memberName: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
    },
    memberRole: {
      ...typography.body2,
      color: colors.textSecondary,
      marginBottom: 4,
    },
    memberStats: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 16,
    },
    ratingText: {
      ...typography.caption,
      color: colors.textSecondary,
      marginLeft: 4,
    },
    jobsText: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    statusIndicator: {
      width: 12,
      height: 12,
      borderRadius: 6,
      marginLeft: 12,
    },
    activeStatus: {
      backgroundColor: colors.success,
    },
    inactiveStatus: {
      backgroundColor: colors.error,
    },
    specialtiesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: 12,
    },
    specialtyBadge: {
      backgroundColor: colors.primaryLight,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      marginRight: 8,
      marginBottom: 4,
    },
    specialtyText: {
      ...typography.caption,
      color: colors.primary,
      fontSize: 10,
    },
    memberActions: {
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

  const totalMembers = teamMembers.length;
  const activeMembers = teamMembers.filter(m => m.isActive).length;
  const avgRating = teamMembers.reduce((sum, m) => sum + m.rating, 0) / teamMembers.length;

  const renderMemberCard = ({ item }: { item: TeamMember }) => (
    <View style={styles.memberCard}>
      <View style={styles.memberHeader}>
        <Image source={{ uri: item.avatar }} style={styles.memberAvatar} />
        <View style={styles.memberInfo}>
          <Text style={styles.memberName}>{item.name}</Text>
          <Text style={styles.memberRole}>{item.role}</Text>
          <View style={styles.memberStats}>
            <View style={styles.ratingContainer}>
              <Star size={14} color={colors.secondary} />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
            <Text style={styles.jobsText}>{item.totalJobs} jobs</Text>
          </View>
        </View>
        <View style={[
          styles.statusIndicator,
          item.isActive ? styles.activeStatus : styles.inactiveStatus
        ]} />
      </View>
      
      <View style={styles.specialtiesContainer}>
        {item.specialties.map((specialty, index) => (
          <View key={index} style={styles.specialtyBadge}>
            <Text style={styles.specialtyText}>{specialty}</Text>
          </View>
        ))}
      </View>
      
      <View style={styles.memberActions}>
        <Pressable style={styles.actionButton}>
          <Phone size={16} color={colors.primary} />
        </Pressable>
        <Pressable style={styles.actionButton}>
          <MessageSquare size={16} color={colors.primary} />
        </Pressable>
        <Pressable style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Edit</Text>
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
        <Text style={styles.title}>Team Management</Text>
        <Pressable 
          style={styles.addButton}
          onPress={() => router.push('/merchant/add-member')}
        >
          <Plus size={24} color="white" />
        </Pressable>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <User size={16} color={colors.primary} />
            </View>
            <Text style={styles.statValue}>{totalMembers}</Text>
            <Text style={styles.statLabel}>Total Members</Text>
          </View>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <UserCheck size={16} color={colors.primary} />
            </View>
            <Text style={styles.statValue}>{activeMembers}</Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Star size={16} color={colors.primary} />
            </View>
            <Text style={styles.statValue}>{avgRating.toFixed(1)}</Text>
            <Text style={styles.statLabel}>Avg Rating</Text>
          </View>
        </View>

        {teamMembers.length > 0 ? (
          <FlatList
            data={teamMembers}
            renderItem={renderMemberCard}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No team members yet</Text>
            <Text style={[styles.emptyText, { fontSize: 14, marginBottom: 16 }]}>
              Add team members to handle service bookings
            </Text>
            <Pressable 
              style={styles.emptyButton}
              onPress={() => router.push('/merchant/add-member')}
            >
              <Plus size={20} color="white" />
              <Text style={styles.emptyButtonText}>Add Team Member</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}