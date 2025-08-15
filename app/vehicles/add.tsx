import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ScrollView } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { typography } from '@/constants/Typography';
import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Camera, Upload, Check } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddVehicleScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const router = useRouter();
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [vin, setVin] = useState('');
  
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
    sectionTitle: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 8,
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
    photoUploadContainer: {
      height: 180,
      backgroundColor: colors.card,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: 16,
    },
    photoUploadText: {
      ...typography.subtitle2,
      color: colors.textSecondary,
      marginTop: 8,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    halfWidth: {
      width: '48%',
    },
    addButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      marginTop: 24,
      marginBottom: 16,
    },
    addButtonText: {
      ...typography.button,
      color: 'white',
    },
    scanButton: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 8,
      borderRadius: 8,
      backgroundColor: colors.primaryLight,
      alignSelf: 'flex-start',
      marginBottom: 16,
    },
    scanButtonText: {
      ...typography.caption,
      color: colors.primary,
      marginLeft: 4,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.title}>{t('addNewVehicle')}</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.photoUploadContainer}>
          <Camera size={40} color={colors.textSecondary} />
          <Text style={styles.photoUploadText}>{t('vehicle')} Photo</Text>
        </View>
        
        <Pressable style={styles.scanButton}>
          <Camera size={16} color={colors.primary} />
          <Text style={styles.scanButtonText}>Scan {t('vin')} or {t('licensePlate')}</Text>
        </Pressable>
        
        <View style={styles.row}>
          <View style={[styles.inputContainer, styles.halfWidth]}>
            <Text style={styles.inputLabel}>{t('make')}</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Toyota"
              placeholderTextColor={colors.textTertiary}
              value={make}
              onChangeText={setMake}
            />
          </View>
          <View style={[styles.inputContainer, styles.halfWidth]}>
            <Text style={styles.inputLabel}>{t('model')}</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Camry"
              placeholderTextColor={colors.textTertiary}
              value={model}
              onChangeText={setModel}
            />
          </View>
        </View>
        
        <View style={styles.row}>
          <View style={[styles.inputContainer, styles.halfWidth]}>
            <Text style={styles.inputLabel}>{t('year')}</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 2020"
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
              value={year}
              onChangeText={setYear}
            />
          </View>
          <View style={[styles.inputContainer, styles.halfWidth]}>
            <Text style={styles.inputLabel}>{t('licensePlate')}</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., ABC1234"
              placeholderTextColor={colors.textTertiary}
              autoCapitalize="characters"
              value={licensePlate}
              onChangeText={setLicensePlate}
            />
          </View>
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Vehicle Identification Number ({t('vin')})</Text>
          <TextInput
            style={styles.input}
            placeholder="17-digit VIN"
            placeholderTextColor={colors.textTertiary}
            autoCapitalize="characters"
            value={vin}
            onChangeText={setVin}
          />
        </View>
        
        <Text style={styles.sectionTitle}>{t('vehicle')} Details</Text>
        
        <View style={styles.row}>
          <View style={[styles.inputContainer, styles.halfWidth]}>
            <Text style={styles.inputLabel}>{t('color')}</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Silver"
              placeholderTextColor={colors.textTertiary}
            />
          </View>
          <View style={[styles.inputContainer, styles.halfWidth]}>
            <Text style={styles.inputLabel}>Trim</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., SE"
              placeholderTextColor={colors.textTertiary}
            />
          </View>
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>{t('mileage')}</Text>
          <TextInput
            style={styles.input}
            placeholder={`Current ${t('mileage')}`}
            placeholderTextColor={colors.textTertiary}
            keyboardType="numeric"
          />
        </View>
        
        <Pressable 
          style={styles.addButton}
          onPress={() => router.back()}
        >
          <Text style={styles.addButtonText}>{t('addVehicle')}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}