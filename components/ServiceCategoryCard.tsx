import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';

interface ServiceCategoryCardProps {
  icon: string;
  title: string;
  onPress?: () => void;
}

export default function ServiceCategoryCard({ icon, title, onPress }: ServiceCategoryCardProps) {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 12,
      width: '13%',
      aspectRatio: 0.85,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
      marginHorizontal: '0.5%',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    iconContainer: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: '#FFFFFF',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 8,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 3,
      },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 5,
    },
    emojiIcon: {
      fontSize: 36,
      lineHeight: 40,
    },
    title: {
      ...typography.caption,
      color: colors.text,
      textAlign: 'center',
      lineHeight: 14,
      fontSize: 10,
      flexShrink: 1,
      fontWeight: '500',
    },
  });

  const getEmojiIcon = () => {
    switch (icon) {
      case 'engine':
        return '🔧';
      case 'tire-repair':
        return '⚡';
      case 'oil-change':
        return '💧';
      case 'emergency':
        return '🚨';
      case 'diagnostics':
        return '🩺';
      case 'battery-change':
        return '🔋';
      case 'car-wash':
        return '🚗';
      case 'detailing':
        return '✨';
      case 'cash-delivery':
        return '💵';
      case 'currency-exchange':
        return '💱';
      case 'healthcare':
        return '🏥';
      case 'dental':
        return '🦷';
      case 'education':
        return '📚';
      case 'beauty':
        return '💇';
      default:
        return '🔧';
    }
  };

  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.iconContainer}>
        <Text style={styles.emojiIcon}>{getEmojiIcon()}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}