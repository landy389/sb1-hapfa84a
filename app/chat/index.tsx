import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Send, Bot, User, Calendar, MapPin, Car } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  suggestions?: string[];
  serviceRecommendation?: {
    name: string;
    price: string;
    route: string;
  };
}

export default function ChatScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI assistant. I can help you find and book services. What do you need help with today?',
      isBot: true,
      timestamp: new Date(),
      suggestions: ['Car maintenance', 'Healthcare services', 'Beauty services', 'Emergency help']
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
      maxWidth: '80%',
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
    botAvatar: {
      backgroundColor: colors.primary,
    },
    userAvatar: {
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
    serviceRecommendation: {
      backgroundColor: colors.primaryLight,
      borderRadius: 12,
      padding: 12,
      marginTop: 8,
    },
    serviceTitle: {
      ...typography.subtitle1,
      color: colors.primary,
      marginBottom: 4,
    },
    servicePrice: {
      ...typography.h5,
      color: colors.primary,
      marginBottom: 8,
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
  });

  // AI Response Logic
  const generateAIResponse = (userMessage: string): Message => {
    const message = userMessage.toLowerCase();
    const messageId = Date.now().toString();
    
    // Service-specific responses
    if (message.includes('oil change') || message.includes('oil service')) {
      return {
        id: messageId,
        text: 'I can help you book an oil change service! We offer standard, synthetic blend, and full synthetic options. Our mobile technicians come to your location.',
        isBot: true,
        timestamp: new Date(),
        serviceRecommendation: {
          name: 'Standard Oil Change',
          price: 'RM 249',
          route: '/services/oil-change'
        },
        suggestions: ['Book oil change', 'Compare oil types', 'Schedule for today']
      };
    }
    
    if (message.includes('tire') || message.includes('wheel')) {
      return {
        id: messageId,
        text: 'I can help with tire services! We offer tire pressure checks, rotation, balancing, and replacement. What specific tire service do you need?',
        isBot: true,
        timestamp: new Date(),
        serviceRecommendation: {
          name: 'Tire Rotation & Pressure',
          price: 'RM 189',
          route: '/services/tire-pressure'
        },
        suggestions: ['Check tire pressure', 'Tire rotation', 'Emergency tire change']
      };
    }
    
    if (message.includes('battery') || message.includes('jump start') || message.includes('dead battery')) {
      return {
        id: messageId,
        text: 'Having battery issues? I can help you with battery replacement or emergency jump start service. Our technicians are available 24/7.',
        isBot: true,
        timestamp: new Date(),
        serviceRecommendation: {
          name: 'Emergency Jump Start',
          price: 'RM 149',
          route: '/services/jump-start'
        },
        suggestions: ['Emergency jump start', 'Battery replacement', 'Battery testing']
      };
    }
    
    if (message.includes('doctor') || message.includes('medical') || message.includes('health')) {
      return {
        id: messageId,
        text: 'I can help you book healthcare services! We offer doctor home visits, video consultations, and live chat with doctors. What type of medical assistance do you need?',
        isBot: true,
        timestamp: new Date(),
        serviceRecommendation: {
          name: 'Doctor Home Visit',
          price: 'RM 299',
          route: '/services/doctor-home-visit'
        },
        suggestions: ['Doctor home visit', 'Video consultation', 'Live doctor chat']
      };
    }
    
    if (message.includes('dental') || message.includes('teeth') || message.includes('tooth')) {
      return {
        id: messageId,
        text: 'I can help with dental services! We offer consultations, cleanings, fillings, and emergency dental care. What dental service do you need?',
        isBot: true,
        timestamp: new Date(),
        serviceRecommendation: {
          name: 'Dental Consultation',
          price: 'RM 199',
          route: '/services/dental-consultation'
        },
        suggestions: ['Dental consultation', 'Dental cleaning', 'Emergency dental']
      };
    }
    
    if (message.includes('cash') || message.includes('money') || message.includes('delivery')) {
      return {
        id: messageId,
        text: 'Need cash delivered? Our secure cash delivery service can bring cash directly to your location. Available 24/7 for emergencies.',
        isBot: true,
        timestamp: new Date(),
        serviceRecommendation: {
          name: 'Emergency Cash Delivery',
          price: 'RM 99',
          route: '/services/cash-delivery'
        },
        suggestions: ['Cash delivery', 'Emergency cash', 'Schedule delivery']
      };
    }
    
    if (message.includes('currency') || message.includes('exchange') || message.includes('foreign money')) {
      return {
        id: messageId,
        text: 'I can help with currency exchange! We offer competitive rates and delivery service for foreign currencies. Perfect for travel or business needs.',
        isBot: true,
        timestamp: new Date(),
        serviceRecommendation: {
          name: 'Currency Exchange',
          price: 'RM 25',
          route: '/services/currency-exchange'
        },
        suggestions: ['Exchange currency', 'Travel money', 'Business exchange']
      };
    }
    
    if (message.includes('beauty') || message.includes('hair') || message.includes('massage') || message.includes('spa')) {
      return {
        id: messageId,
        text: 'Looking for beauty services? We offer hair styling, massage therapy, spa packages, nail services, and more. What beauty service interests you?',
        isBot: true,
        timestamp: new Date(),
        serviceRecommendation: {
          name: 'Hair Styling',
          price: 'RM 149',
          route: '/services/hair-styling'
        },
        suggestions: ['Hair styling', 'Massage therapy', 'Spa package', 'Nail services']
      };
    }
    
    if (message.includes('emergency') || message.includes('urgent') || message.includes('help')) {
      return {
        id: messageId,
        text: 'This sounds urgent! For immediate emergency assistance, you can use our emergency button. For other urgent services, I can help you book same-day appointments.',
        isBot: true,
        timestamp: new Date(),
        suggestions: ['Emergency assistance', 'Same-day service', 'Urgent booking', 'Call emergency']
      };
    }
    
    if (message.includes('car wash') || message.includes('wash') || message.includes('clean')) {
      return {
        id: messageId,
        text: 'I can help you book a car wash service! We offer basic exterior wash, premium wash with vacuum, and deluxe full service. All services come to your location.',
        isBot: true,
        timestamp: new Date(),
        serviceRecommendation: {
          name: 'Premium Car Wash',
          price: 'RM 159',
          route: '/services/car-wash'
        },
        suggestions: ['Premium car wash', 'Basic wash', 'Deluxe service']
      };
    }
    
    if (message.includes('education') || message.includes('tutor') || message.includes('lesson')) {
      return {
        id: messageId,
        text: 'I can help with educational services! We offer private tutoring, language lessons, fitness instruction, and various skill workshops. What would you like to learn?',
        isBot: true,
        timestamp: new Date(),
        serviceRecommendation: {
          name: 'Private Tutoring',
          price: 'RM 199',
          route: '/services/private-tutoring'
        },
        suggestions: ['Private tutoring', 'Language lessons', 'Fitness training', 'Skills workshop']
      };
    }
    
    // Booking-related responses
    if (message.includes('book') || message.includes('schedule') || message.includes('appointment')) {
      return {
        id: messageId,
        text: 'I\'d be happy to help you book a service! What type of service are you looking for? I can help you find the right service and guide you through the booking process.',
        isBot: true,
        timestamp: new Date(),
        suggestions: ['Car services', 'Healthcare', 'Beauty services', 'Browse all services']
      };
    }
    
    if (message.includes('price') || message.includes('cost') || message.includes('how much')) {
      return {
        id: messageId,
        text: 'I can help you with pricing information! Our services range from RM 25 for basic services to RM 799 for premium packages. What specific service are you interested in?',
        isBot: true,
        timestamp: new Date(),
        suggestions: ['Oil change prices', 'Healthcare costs', 'Beauty service rates', 'Compare prices']
      };
    }
    
    if (message.includes('location') || message.includes('where') || message.includes('address')) {
      return {
        id: messageId,
        text: 'Most of our services come to your location! We provide mobile services for automotive, healthcare, beauty, and more. Just provide your address when booking.',
        isBot: true,
        timestamp: new Date(),
        suggestions: ['Mobile services', 'Service areas', 'Home service', 'Office service']
      };
    }
    
    // Greeting responses
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        id: messageId,
        text: 'Hello! Welcome to our service platform. I\'m here to help you find and book the perfect service. What can I assist you with today?',
        isBot: true,
        timestamp: new Date(),
        suggestions: ['Show all services', 'Car maintenance', 'Healthcare', 'Emergency help']
      };
    }
    
    // Default response
    return {
      id: messageId,
      text: 'I understand you\'re looking for assistance. I can help you with automotive services, healthcare, beauty treatments, education, and more. Could you tell me more about what you need?',
      isBot: true,
      timestamp: new Date(),
      suggestions: ['Browse services', 'Car services', 'Healthcare', 'Beauty services', 'Emergency help']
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

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = generateAIResponse(userMessage.text);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleSuggestionPress = (suggestion: string) => {
    setInputText(suggestion);
    handleSendMessage();
  };

  const handleServiceBooking = (route: string) => {
    router.push(route);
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
          item.isBot ? styles.botAvatar : styles.userAvatar
        ]}>
          {item.isBot ? (
            <Bot size={16} color="white" />
          ) : (
            <User size={16} color="white" />
          )}
        </View>
        
        <View style={{ flex: 1 }}>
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
          
          {item.serviceRecommendation && (
            <View style={styles.serviceRecommendation}>
              <Text style={styles.serviceTitle}>{item.serviceRecommendation.name}</Text>
              <Text style={styles.servicePrice}>{item.serviceRecommendation.price}</Text>
              <Pressable 
                style={styles.bookServiceButton}
                onPress={() => handleServiceBooking(item.serviceRecommendation!.route)}
              >
                <Text style={styles.bookServiceText}>Book Now</Text>
              </Pressable>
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
      <View style={[styles.messageAvatar, styles.botAvatar]}>
        <Bot size={16} color="white" />
      </View>
      <Text style={styles.typingText}>AI is typing...</Text>
    </View>
  );

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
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
          <Text style={styles.title}>AI Assistant</Text>
          <Text style={styles.subtitle}>Here to help with your service needs</Text>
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
            placeholder="Ask me about any service..."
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