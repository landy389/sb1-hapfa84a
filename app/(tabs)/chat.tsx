import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bot, MessageSquare, Zap, Calendar } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function ChatTabScreen() {
  const { colors } = useTheme();
  const router = useRouter();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: 24,
      justifyContent: 'center',
      alignItems: 'center',
    },
    botIcon: {
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 32,
    },
    title: {
      ...typography.h2,
      color: colors.text,
      textAlign: 'center',
      marginBottom: 16,
    },
    description: {
      ...typography.body1,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: 32,
      lineHeight: 24,
    },
    featuresContainer: {
      width: '100%',
      marginBottom: 32,
    },
    featureItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
    },
    featureIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    featureContent: {
      flex: 1,
    },
    featureTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
    },
    featureDescription: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    startChatButton: {
      backgroundColor: colors.primary,
      borderRadius: 24,
      paddingVertical: 16,
      paddingHorizontal: 32,
      flexDirection: 'row',
      alignItems: 'center',
    },
    startChatText: {
      ...typography.button,
      color: 'white',
      marginLeft: 8,
    },
  });

  const features = [
    {
      icon: <MessageSquare size={20} color={colors.primary} />,
      title: 'Smart Service Recommendations',
      description: 'Get personalized service suggestions based on your needs'
    },
    {
      icon: <Zap size={20} color={colors.primary} />,
      title: 'Instant Booking Assistance',
      description: 'Book services quickly with AI-guided help'
    },
    {
      icon: <Calendar size={20} color={colors.primary} />,
      title: '24/7 Availability',
      description: 'Get help anytime, day or night'
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.botIcon}>
        <Bot size={60} color="white" />
      </View>
      
      <Text style={styles.title}>AI Service Assistant</Text>
      <Text style={styles.description}>
        Your intelligent helper for finding and booking services. 
        Ask me anything about our automotive, healthcare, beauty, 
        and educational services.
      </Text>
      
      <View style={styles.featuresContainer}>
        {features.map((feature, index) => (
          <View key={index} style={styles.featureItem}>
            <View style={styles.featureIcon}>
              {feature.icon}
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </View>
          </View>
        ))}
      </View>
      
      <Pressable 
        style={styles.startChatButton}
        onPress={() => router.push('/chat')}
      >
        <Bot size={20} color="white" />
        <Text style={styles.startChatText}>Start Chatting</Text>
      </Pressable>
    </SafeAreaView>
  );
}