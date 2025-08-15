import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Bot, X, MessageSquare } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface ChatWidgetProps {
  onPress?: () => void;
}

export default function ChatWidget({ onPress }: ChatWidgetProps) {
  const { colors } = useTheme();
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);
  const [animation] = useState(new Animated.Value(0));

  const styles = StyleSheet.create({
    container: {
      position: 'absolute',
      bottom: 100,
      right: 16,
      zIndex: 1000,
    },
    chatButton: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    expandedContainer: {
      position: 'absolute',
      bottom: 70,
      right: 0,
      backgroundColor: colors.background,
      borderRadius: 16,
      padding: 16,
      width: 280,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 8,
      borderWidth: 1,
      borderColor: colors.border,
    },
    expandedHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    expandedTitle: {
      ...typography.subtitle1,
      color: colors.text,
    },
    closeButton: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: colors.card,
      justifyContent: 'center',
      alignItems: 'center',
    },
    expandedContent: {
      marginBottom: 16,
    },
    expandedText: {
      ...typography.body2,
      color: colors.textSecondary,
      lineHeight: 20,
      marginBottom: 12,
    },
    quickActions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: 12,
    },
    quickAction: {
      backgroundColor: colors.primaryLight,
      borderRadius: 12,
      paddingHorizontal: 8,
      paddingVertical: 4,
      marginRight: 6,
      marginBottom: 6,
    },
    quickActionText: {
      ...typography.caption,
      color: colors.primary,
      fontSize: 10,
    },
    startChatButton: {
      backgroundColor: colors.primary,
      borderRadius: 8,
      paddingVertical: 8,
      alignItems: 'center',
    },
    startChatText: {
      ...typography.button,
      color: 'white',
      fontSize: 12,
    },
    pulseAnimation: {
      position: 'absolute',
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: colors.primary,
      opacity: 0.3,
    },
  });

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
    Animated.timing(animation, {
      toValue: isExpanded ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const handleStartChat = () => {
    setIsExpanded(false);
    router.push('/chat');
    onPress?.();
  };

  const quickActions = [
    'Oil Change',
    'Doctor Visit',
    'Car Wash',
    'Emergency Help'
  ];

  return (
    <View style={styles.container}>
      {isExpanded && (
        <Animated.View 
          style={[
            styles.expandedContainer,
            {
              opacity: animation,
              transform: [{
                scale: animation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.8, 1],
                })
              }]
            }
          ]}
        >
          <View style={styles.expandedHeader}>
            <Text style={styles.expandedTitle}>AI Assistant</Text>
            <Pressable style={styles.closeButton} onPress={toggleExpanded}>
              <X size={12} color={colors.textSecondary} />
            </Pressable>
          </View>
          
          <View style={styles.expandedContent}>
            <Text style={styles.expandedText}>
              Hi! I can help you find and book services. What do you need assistance with?
            </Text>
            
            <View style={styles.quickActions}>
              {quickActions.map((action, index) => (
                <Pressable key={index} style={styles.quickAction}>
                  <Text style={styles.quickActionText}>{action}</Text>
                </Pressable>
              ))}
            </View>
            
            <Pressable style={styles.startChatButton} onPress={handleStartChat}>
              <Text style={styles.startChatText}>Start Conversation</Text>
            </Pressable>
          </View>
        </Animated.View>
      )}
      
      <Pressable style={styles.chatButton} onPress={toggleExpanded}>
        {isExpanded ? (
          <X size={24} color="white" />
        ) : (
          <Bot size={24} color="white" />
        )}
      </Pressable>
    </View>
  );
}