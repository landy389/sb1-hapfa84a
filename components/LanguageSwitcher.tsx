import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { typography } from '@/constants/Typography';
import { Globe } from 'lucide-react-native';

export default function LanguageSwitcher() {
  const { colors } = useTheme();
  const { language, setLanguage, availableLanguages, t } = useLanguage();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    icon: {
      marginRight: 8,
    },
    title: {
      ...typography.subtitle1,
      color: colors.text,
    },
    languageOption: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 8,
      marginBottom: 8,
      borderWidth: 1,
      borderColor: colors.border,
    },
    selectedLanguage: {
      backgroundColor: colors.primaryLight,
      borderColor: colors.primary,
    },
    languageFlag: {
      fontSize: 24,
      marginRight: 12,
    },
    languageInfo: {
      flex: 1,
    },
    languageName: {
      ...typography.subtitle1,
      color: colors.text,
    },
    selectedLanguageName: {
      color: colors.primary,
    },
    languageCode: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    selectedLanguageCode: {
      color: colors.primary,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Globe size={20} color={colors.primary} style={styles.icon} />
        <Text style={styles.title}>{t('language')}</Text>
      </View>
      
      {Object.values(availableLanguages).map((lang) => (
        <Pressable
          key={lang.code}
          style={[
            styles.languageOption,
            language === lang.code && styles.selectedLanguage
          ]}
          onPress={() => setLanguage(lang.code)}
        >
          <Text style={styles.languageFlag}>{lang.flag}</Text>
          <View style={styles.languageInfo}>
            <Text style={[
              styles.languageName,
              language === lang.code && styles.selectedLanguageName
            ]}>
              {lang.name}
            </Text>
            <Text style={[
              styles.languageCode,
              language === lang.code && styles.selectedLanguageCode
            ]}>
              {lang.code.toUpperCase()}
            </Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}