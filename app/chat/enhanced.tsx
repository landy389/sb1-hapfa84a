import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Send, Bot, User, Sparkles, Calendar, MapPin } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAIServiceMatcher } from '@/components/AIServiceMatcher';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  suggestions?: string[];
  serviceMatches?: Array<{
    name: string;
    price: string;
    route: string;
    confidence: number;
  }>;
}

export default function EnhancedChatScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const router = useRouter();
  const { matchServices, getServiceSuggestions } = useAIServiceMatcher();
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your intelligent service assistant. I can help you find the perfect service and guide you through booking. What do you need help with today?',
      isBot: true,
      timestamp: new Date(),
      suggestions: ['Car maintenance', 'Healthcare services', 'Beauty treatments', 'Emergency help', 'Browse all services']
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      backgroundColor: colors.card,
    },
    backButton: {
      marginRight: 16,
    },
    headerContent: {
      flex: 1,
    },
    title: {
      ...typography.h3,
      color: colors.text,
    },
    subtitle: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    botAvatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    messagesContainer: {
      flex: 1,
      paddingHorizontal: 16,
    },
    messageContainer: {
      marginVertical: 8,
      maxWidth: '85%',
    },
    botMessageContainer: {
      alignSelf: 'flex-start',
    },
    userMessageContainer: {
      alignSelf: 'flex-end',
    },
    messageWrapper: {
      flexDirection: 'row',
      alignItems: 'flex-end',
    },
    userMessageWrapper: {
      flexDirection: 'row-reverse',
    },
    messageAvatar: {
      width: 32,
      height: 32,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: 8,
    },
    botAvatarSmall: {
      backgroundColor: colors.primary,
    },
    userAvatarSmall: {
      backgroundColor: colors.secondary,
    },
    messageBubble: {
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 12,
      maxWidth: '100%',
    },
    botMessage: {
      backgroundColor: colors.card,
      borderBottomLeftRadius: 4,
    },
    userMessage: {
      backgroundColor: colors.primary,
      borderBottomRightRadius: 4,
    },
    messageText: {
      ...typography.body2,
      lineHeight: 20,
    },
    botMessageText: {
      color: colors.text,
    },
    userMessageText: {
      color: 'white',
    },
    timestamp: {
      ...typography.caption,
      color: colors.textTertiary,
      marginTop: 4,
      textAlign: 'center',
    },
    suggestionsContainer: {
      marginTop: 8,
    },
    suggestionButton: {
      backgroundColor: colors.primaryLight,
      borderRadius: 16,
      paddingHorizontal: 12,
      paddingVertical: 6,
      marginRight: 8,
      marginBottom: 6,
    },
    suggestionText: {
      ...typography.caption,
      color: colors.primary,
    },
    serviceMatchesContainer: {
      marginTop: 8,
    },
    serviceMatch: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 8,
      borderLeftWidth: 3,
      borderLeftColor: colors.primary,
    },
    serviceMatchHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    serviceMatchName: {
      ...typography.subtitle1,
      color: colors.text,
      flex: 1,
    },
    serviceMatchPrice: {
      ...typography.h5,
      color: colors.primary,
    },
    confidenceIndicator: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    confidenceText: {
      ...typography.caption,
      color: colors.textSecondary,
      marginLeft: 4,
    },
    bookServiceButton: {
      backgroundColor: colors.primary,
      borderRadius: 8,
      paddingVertical: 8,
      paddingHorizontal: 12,
      alignSelf: 'flex-start',
    },
    bookServiceText: {
      ...typography.button,
      color: 'white',
      fontSize: 12,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      backgroundColor: colors.background,
    },
    textInput: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: 24,
      paddingHorizontal: 16,
      paddingVertical: 12,
      marginRight: 12,
      fontFamily: 'Inter-Regular',
      fontSize: 16,
      color: colors.text,
      maxHeight: 100,
    },
    sendButton: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    disabledSendButton: {
      backgroundColor: colors.textTertiary,
    },
    typingIndicator: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    typingText: {
      ...typography.caption,
      color: colors.textSecondary,
      marginLeft: 8,
    },
    suggestionsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    aiIndicator: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.primaryLight,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      alignSelf: 'flex-start',
      marginBottom: 8,
    },
    aiIndicatorText: {
      ...typography.caption,
      color: colors.primary,
      marginLeft: 4,
      fontSize: 10,
    },
  });

  // Enhanced AI Response Logic
  const generateEnhancedAIResponse = (userMessage: string): Message => {
    const messageId = Date.now().toString();
    const matches = matchServices(userMessage);
    
    if (matches.length > 0) {
      const topMatch = matches[0];
      let responseText = '';
      
      if (matches.length === 1) {
        responseText = `Great! I found the perfect service for you: ${topMatch.name}. This service costs ${topMatch.price} and I can help you book it right away.`;
      } else {
        responseText = `I found ${matches.length} services that match your request. Here are the best options for you:`;
      }
      
      return {
        id: messageId,
        text: responseText,
        isBot: true,
        timestamp: new Date(),
        serviceMatches: matches,
        suggestions: ['Book this service', 'Compare options', 'Ask about pricing', 'Schedule for today']
      };
    }
    
    // Intent-based responses
    const message = userMessage.toLowerCase();
    
    if (message.includes('emergency') || message.includes('urgent')) {
      return {
        id: messageId,
        text: 'I understand this is urgent! For immediate emergency assistance, I can connect you to our 24/7 emergency services. What type of emergency are you experiencing?',
        isBot: true,
        timestamp: new Date(),
        suggestions: ['Car emergency', 'Medical emergency', 'Emergency cash', 'Call emergency line']
      };
    }
    
    if (message.includes('book') || message.includes('schedule') || message.includes('appointment')) {
      return {
        id: messageId,
        text: 'I\'d love to help you book a service! To get started, could you tell me what type of service you need? I can guide you through the entire booking process.',
        isBot: true,
        timestamp: new Date(),
        suggestions: getServiceSuggestions()
      };
    }
    
    if (message.includes('price') || message.includes('cost') || message.includes('how much')) {
      return {
        id: messageId,
        text: 'I can provide pricing information for all our services! Our prices range from RM 25 for basic services to RM 799 for premium packages. What specific service pricing would you like to know about?',
        isBot: true,
        timestamp: new Date(),
        suggestions: ['Automotive prices', 'Healthcare costs', 'Beauty service rates', 'Emergency service costs']
      };
    }
    
    if (message.includes('when') || message.includes('available') || message.includes('time')) {
      return {
        id: messageId,
        text: 'Most of our services are available 7 days a week, with many offering same-day booking! Emergency services are available 24/7. What service are you looking to schedule?',
        isBot: true,
        timestamp: new Date(),
        suggestions: ['Same-day service', 'Emergency availability', 'Weekend booking', 'Schedule service']
      };
    }
    
    if (message.includes('location') || message.includes('where') || message.includes('address')) {
      return {
        id: messageId,
        text: 'Great question! Most of our services come directly to you - whether that\'s your home, office, or any location you specify. We bring the service to you for maximum convenience!',
        isBot: true,
        timestamp: new Date(),
        suggestions: ['Home service', 'Office service', 'Mobile services', 'Service areas']
      };
    }
    
    // Greeting responses
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        id: messageId,
        text: 'Hello there! 👋 I\'m excited to help you today. I can assist you with finding services, checking prices, booking appointments, and answering any questions you have. What brings you here today?',
        isBot: true,
        timestamp: new Date(),
        suggestions: ['Show popular services', 'I need car service', 'Healthcare options', 'Beauty services', 'Emergency help']
      };
    }
    
    // Default intelligent response
    return {
      id: messageId,
      text: 'I\'m here to help you find the perfect service! I can assist with automotive maintenance, healthcare, beauty treatments, educational services, and emergency assistance. Could you tell me a bit more about what you\'re looking for?',
      isBot: true,
      timestamp: new Date(),
      suggestions: ['Browse all services', 'Car maintenance', 'Healthcare services', 'Beauty treatments', 'Educational services']
    };
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI processing time
    setTimeout(() => {
      const aiResponse = generateEnhancedAIResponse(userMessage.text);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 800 + Math.random() * 1200);
  };

  const handleSuggestionPress = (suggestion: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: suggestion,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = generateEnhancedAIResponse(suggestion);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 600);
  };

  const handleServiceBooking = (route: string) => {
    router.push(route);
  };

  const renderConfidenceStars = (confidence: number) => {
    const stars = Math.round(confidence * 5);
    return (
      <View style={styles.confidenceIndicator}>
        {[...Array(5)].map((_, index) => (
          <Sparkles 
            key={index} 
            size={12} 
            color={index < stars ? colors.secondary : colors.textTertiary} 
          />
        ))}
        <Text style={styles.confidenceText}>
          {Math.round(confidence * 100)}% match
        </Text>
      </View>
    );
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={[
      styles.messageContainer,
      item.isBot ? styles.botMessageContainer : styles.userMessageContainer
    ]}>
      <View style={[
        styles.messageWrapper,
        !item.isBot && styles.userMessageWrapper
      ]}>
        <View style={[
          styles.messageAvatar,
          item.isBot ? styles.botAvatarSmall : styles.userAvatarSmall
        ]}>
          {item.isBot ? (
            <Bot size={16} color="white" />
          ) : (
            <User size={16} color="white" />
          )}
        </View>
        
        <View style={{ flex: 1 }}>
          {item.isBot && (
            <View style={styles.aiIndicator}>
              <Sparkles size={12} color={colors.primary} />
              <Text style={styles.aiIndicatorText}>AI ASSISTANT</Text>
            </View>
          )}
          
          <View style={[
            styles.messageBubble,
            item.isBot ? styles.botMessage : styles.userMessage
          ]}>
            <Text style={[
              styles.messageText,
              item.isBot ? styles.botMessageText : styles.userMessageText
            ]}>
              {item.text}
            </Text>
          </View>
          
          {item.serviceMatches && item.serviceMatches.length > 0 && (
            <View style={styles.serviceMatchesContainer}>
              {item.serviceMatches.map((service, index) => (
                <View key={index} style={styles.serviceMatch}>
                  <View style={styles.serviceMatchHeader}>
                    <Text style={styles.serviceMatchName}>{service.name}</Text>
                    <Text style={styles.serviceMatchPrice}>{service.price}</Text>
                  </View>
                  {renderConfidenceStars(service.confidence)}
                  <Pressable 
                    style={styles.bookServiceButton}
                    onPress={() => handleServiceBooking(service.route)}
                  >
                    <Text style={styles.bookServiceText}>Book This Service</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          )}
          
          {item.suggestions && (
            <View style={styles.suggestionsContainer}>
              <View style={styles.suggestionsRow}>
                {item.suggestions.map((suggestion, index) => (
                  <Pressable
                    key={index}
                    style={styles.suggestionButton}
                    onPress={() => handleSuggestionPress(suggestion)}
                  >
                    <Text style={styles.suggestionText}>{suggestion}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}
          
          <Text style={styles.timestamp}>
            {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      </View>
    </View>
  );

  const renderTypingIndicator = () => (
    <View style={styles.typingIndicator}>
      <View style={[styles.messageAvatar, styles.botAvatarSmall]}>
        <Bot size={16} color="white" />
      </View>
      <Text style={styles.typingText}>AI is analyzing your request...</Text>
    </View>
  );

  useEffect(() => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={colors.text} />
        </Pressable>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Enhanced AI Assistant</Text>
          <Text style={styles.subtitle}>Intelligent service matching & booking</Text>
        </View>
        <View style={styles.botAvatar}>
          <Bot size={20} color="white" />
        </View>
      </View>

      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          style={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        />
        
        {isTyping && renderTypingIndicator()}
        
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Describe what service you need..."
            placeholderTextColor={colors.textTertiary}
            value={inputText}
            onChangeText={setInputText}
            multiline
            onSubmitEditing={handleSendMessage}
            returnKeyType="send"
          />
          <Pressable
            style={[
              styles.sendButton,
              !inputText.trim() && styles.disabledSendButton
            ]}
            onPress={handleSendMessage}
            disabled={!inputText.trim()}
          >
            <Send size={20} color="white" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}