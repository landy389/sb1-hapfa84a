import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Alert } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Users, DollarSign, Clock } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MerchantAddServiceScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [serviceName, setServiceName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [basePrice, setBasePrice] = useState('');
  const [duration, setDuration] = useState('');
  const [description, setDescription] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [serviceAreas, setServiceAreas] = useState('');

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
    },
    content: {
      flex: 1,
      padding: 16,
    },
    sectionTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 12,
      marginTop: 16,
    },
    inputContainer: {
      marginBottom: 16,
    },
    inputLabel: {
      ...typography.caption,
      color: colors.textSecondary,
      marginBottom: 4,
    },
    input: {
      height: 48,
      backgroundColor: colors.card,
      borderRadius: 8,
      paddingHorizontal: 16,
      fontFamily: 'Inter-Regular',
      fontSize: 16,
      color: colors.text,
    },
    textArea: {
      height: 100,
      textAlignVertical: 'top',
      paddingTop: 12,
    },
    categoriesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    categoryOption: {
      width: '48%',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: 'transparent',
    },
    selectedCategory: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLight,
    },
    categoryIcon: {
      fontSize: 32,
      marginBottom: 8,
    },
    categoryTitle: {
      ...typography.subtitle2,
      color: colors.text,
      textAlign: 'center',
    },
    selectedCategoryTitle: {
      color: colors.primary,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    halfWidth: {
      width: '48%',
    },
    saveButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      marginTop: 24,
    },
    disabledButton: {
      backgroundColor: colors.textTertiary,
    },
    saveButtonText: {
      ...typography.button,
      color: 'white',
    },
    previewCard: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginTop: 16,
    },
    previewTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 12,
    },
    previewRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    previewLabel: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    previewValue: {
      ...typography.body2,
      color: colors.text,
    },
    businessInfo: {
      backgroundColor: colors.primaryLight,
      padding: 16,
      borderRadius: 12,
      marginBottom: 16,
    },
    businessInfoTitle: {
      ...typography.subtitle1,
      color: colors.primary,
      marginBottom: 8,
    },
    businessInfoText: {
      ...typography.body2,
      color: colors.primary,
    },
  });

  const categories = [
    { id: 'automotive', title: 'Automotive', icon: '🚗' },
    { id: 'healthcare', title: 'Healthcare', icon: '🏥' },
    { id: 'beauty', title: 'Beauty', icon: '💇' },
    { id: 'education', title: 'Education', icon: '📚' },
    { id: 'cleaning', title: 'Cleaning', icon: '🧹' },
    { id: 'maintenance', title: 'Maintenance', icon: '🔧' },
  ];

  const handleSave = () => {
    if (!serviceName || !selectedCategory || !basePrice || !duration || !description || !teamSize) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const newService = {
      id: Date.now().toString(),
      name: serviceName,
      category: selectedCategory,
      basePrice: parseFloat(basePrice),
      duration: parseInt(duration),
      description,
      teamSize: parseInt(teamSize),
      serviceAreas: serviceAreas.split(',').map(area => area.trim()),
      isActive: true
    };

    console.log('Adding merchant service:', newService);
    
    Alert.alert(
      'Success',
      'Service added successfully! Your team can now receive bookings for this service.',
      [
        {
          text: 'OK',
          onPress: () => router.back()
        }
      ]
    );
  };

  const isFormValid = serviceName && selectedCategory && basePrice && duration && description && teamSize;

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>Add Company Service</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.businessInfo}>
          <Text style={styles.businessInfoTitle}>AutoCare Solutions</Text>
          <Text style={styles.businessInfoText}>
            Adding services for your company. These will be available to customers in your service areas.
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Service Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Premium Car Wash"
            placeholderTextColor={colors.textTertiary}
            value={serviceName}
            onChangeText={setServiceName}
          />
        </View>

        <Text style={styles.sectionTitle}>Select Category</Text>
        <View style={styles.categoriesContainer}>
          {categories.map(category => (
            <Pressable
              key={category.id}
              style={[
                styles.categoryOption,
                selectedCategory === category.id && styles.selectedCategory
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text style={[
                styles.categoryTitle,
                selectedCategory === category.id && styles.selectedCategoryTitle
              ]}>
                {category.title}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.row}>
          <View style={[styles.inputContainer, styles.halfWidth]}>
            <Text style={styles.inputLabel}>Base Price (RM)</Text>
            <TextInput
              style={styles.input}
              placeholder="159"
              placeholderTextColor={colors.textTertiary}
              value={basePrice}
              onChangeText={setBasePrice}
              keyboardType="numeric"
            />
          </View>
          <View style={[styles.inputContainer, styles.halfWidth]}>
            <Text style={styles.inputLabel}>Duration (minutes)</Text>
            <TextInput
              style={styles.input}
              placeholder="90"
              placeholderTextColor={colors.textTertiary}
              value={duration}
              onChangeText={setDuration}
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Team Size Required</Text>
          <TextInput
            style={styles.input}
            placeholder="Number of team members needed"
            placeholderTextColor={colors.textTertiary}
            value={teamSize}
            onChangeText={setTeamSize}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Service Areas (comma separated)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Kuala Lumpur, Petaling Jaya, Subang"
            placeholderTextColor={colors.textTertiary}
            value={serviceAreas}
            onChangeText={setServiceAreas}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Service Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Describe your service offering in detail..."
            placeholderTextColor={colors.textTertiary}
            value={description}
            onChangeText={setDescription}
            multiline
          />
        </View>

        {isFormValid && (
          <View style={styles.previewCard}>
            <Text style={styles.previewTitle}>Service Preview</Text>
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Service:</Text>
              <Text style={styles.previewValue}>{serviceName}</Text>
            </View>
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Category:</Text>
              <Text style={styles.previewValue}>{categories.find(c => c.id === selectedCategory)?.title}</Text>
            </View>
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Price:</Text>
              <Text style={styles.previewValue}>RM {basePrice}</Text>
            </View>
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Duration:</Text>
              <Text style={styles.previewValue}>{duration} minutes</Text>
            </View>
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Team Size:</Text>
              <Text style={styles.previewValue}>{teamSize} members</Text>
            </View>
          </View>
        )}

        <Pressable 
          style={[
            styles.saveButton,
            !isFormValid && styles.disabledButton
          ]}
          onPress={handleSave}
          disabled={!isFormValid}
        >
          <Text style={styles.saveButtonText}>Add Service</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}