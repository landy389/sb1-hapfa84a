import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Wrench, Droplet, Fuel, ClipboardCheck, Banknote, Battery, Car, Sparkles, DollarSign, Stethoscope, MessageSquare, Video, Truck, Pill } from 'lucide-react-native';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  onPress?: () => void;
}

export default function ServiceCard({ icon, title, description, onPress }: ServiceCardProps) {
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    container: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
      minHeight: 120,
    },
    iconContainer: {
      width: 48,
      height: 48,
      borderRadius: 12,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 12,
    },
    title: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
      lineHeight: 18,
    },
    description: {
      ...typography.caption,
      color: colors.textSecondary,
      lineHeight: 16,
      flexShrink: 1,
    },
  });

  const getIconComponent = () => {
    const iconSize = 24;
    const iconColor = colors.primary;
    
    switch (icon) {
      case 'tire-repair':
        return <Wrench size={iconSize} color={iconColor} />;
      case 'oil-change':
        return <Droplet size={iconSize} color={iconColor} />;
      case 'fuel-delivery':
        return <Fuel size={iconSize} color={iconColor} />;
      case 'inspection':
        return <ClipboardCheck size={iconSize} color={iconColor} />;
      case 'cash-delivery':
        return <Banknote size={iconSize} color={iconColor} />;
      case 'battery-change':
        return <Battery size={iconSize} color={iconColor} />;
      case 'car-wash':
        return <Car size={iconSize} color={iconColor} />;
      case 'detailing':
        return <Sparkles size={iconSize} color={iconColor} />;
      case 'currency-exchange':
        return <DollarSign size={iconSize} color={iconColor} />;
      case 'doctor-visit':
        return <Stethoscope size={iconSize} color={iconColor} />;
      case 'doctor-chat':
        return <MessageSquare size={iconSize} color={iconColor} />;
      case 'video-consultation':
        return <Video size={iconSize} color={iconColor} />;
      case 'ambulance':
        return <Truck size={iconSize} color={iconColor} />;
      case 'medication-delivery':
        return <Pill size={iconSize} color={iconColor} />;
      default:
        return <Wrench size={iconSize} color={iconColor} />;
    }
  };

  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.iconContainer}>
        {getIconComponent()}
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </Pressable>
  );
}