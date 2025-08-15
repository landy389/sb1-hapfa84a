import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { MapPin, ChevronDown } from 'lucide-react-native';

export default function LocationBar() {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.card,
      margin: 16,
      borderRadius: 12,
      padding: 12,
      flexDirection: 'row',
      alignItems: 'center',
    },
    icon: {
      marginRight: 8,
    },
    locationContainer: {
      flex: 1,
    },
    locationLabel: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    locationText: {
      ...typography.subtitle1,
      color: colors.text,
    },
  });

  return (
    <Pressable style={styles.container}>
      <MapPin
        size={20}
        color={colors.primary}
        style={styles.icon}
      />
      <View style={styles.locationContainer}>
        <Text style={styles.locationLabel}>Current Location</Text>
        <Text style={styles.locationText}>123 Main Street, Anytown, CA</Text>
      </View>
      <ChevronDown size={20} color={colors.textSecondary} />
    </Pressable>
  );
}