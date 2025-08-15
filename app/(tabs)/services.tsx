import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Alert } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { typography } from '@/constants/Typography';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Filter, ArrowRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import ServiceCategoryCard from '@/components/ServiceCategoryCard';
import ChatWidget from '@/components/ChatWidget';

// Helper function to normalize text for search
const normalizeText = (text: string) => {
  return text.toLowerCase().trim();
};

export default function ServicesScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredServices, setFilteredServices] = useState<any[]>([]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 8,
    },
    title: {
      ...typography.h2,
      color: colors.text,
      marginBottom: 8,
    },
    searchContainer: {
      flexDirection: 'row',
      marginTop: 16,
      paddingHorizontal: 16,
      marginBottom: 24,
    },
    searchInputContainer: {
      flex: 1,
      height: 48,
      backgroundColor: colors.card,
      borderRadius: 12,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 12,
    },
    searchInput: {
      flex: 1,
      height: '100%',
      marginLeft: 8,
      fontFamily: 'Inter-Regular',
      fontSize: 14,
      color: colors.text,
    },
    filterButton: {
      width: 48,
      height: 48,
      backgroundColor: colors.primary,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    section: {
      paddingHorizontal: 16,
      marginBottom: 24,
    },
    sectionHeader: {
      ...typography.h5,
      color: colors.text,
      marginBottom: 16,
    },
    categoriesContainer: {
      marginBottom: 24,
    },
    categoriesGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
    },
    popularContainer: {
      marginBottom: 24,
    },
    serviceItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
    },
    serviceIcon: {
      width: 48,
      height: 48,
      borderRadius: 12,
      backgroundColor: colors.primaryLight,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    serviceDetails: {
      flex: 1,
    },
    serviceName: {
      ...typography.subtitle1,
      color: colors.text,
      marginBottom: 4,
    },
    serviceDescription: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    servicePrice: {
      ...typography.h5,
      color: colors.text,
      marginRight: 8,
    },
    viewButton: {
      marginLeft: 8,
    },
    noResultsContainer: {
      alignItems: 'center',
      paddingVertical: 32,
    },
    noResultsText: {
      ...typography.subtitle1,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    clearSearchButton: {
      marginTop: 8,
    },
    clearSearchText: {
      ...typography.button,
      color: colors.primary,
    },
  });

  const popularServices = [
    {
      id: '1',
      nameKey: 'standardOilChange',
      descriptionKey: 'standardOilChangeDesc',
      price: 'RM 249',
      icon: 'oil-change',
      route: '/services/oil-change',
      category: 'oil',
      keywords: ['oil', 'change', 'maintenance', 'engine', 'filter', '机油', '更换', '保养', '发动机', '滤芯']
    },
    {
      id: '2',
      nameKey: 'tireRotationPressure',
      descriptionKey: 'tireRotationPressureDesc',
      price: 'RM 189',
      icon: 'tire-repair',
      route: '/services/tire-pressure',
      category: 'tires',
      keywords: ['tire', 'rotation', 'pressure', 'balance', 'wheels', '轮胎', '换位', '气压', '平衡', '车轮']
    },
    {
      id: '3',
      nameKey: 'emergencyJumpStart',
      descriptionKey: 'emergencyJumpStartDesc',
      price: 'RM 149',
      icon: 'battery',
      route: '/services/jump-start',
      category: 'emergency',
      keywords: ['jump', 'start', 'battery', 'emergency', 'dead', '搭电', '启动', '电池', '紧急', '没电']
    },
    {
      id: '4',
      nameKey: 'cashDeliveryService',
      descriptionKey: 'cashDeliveryServiceDesc',
      price: 'RM 99',
      icon: 'cash-delivery',
      route: '/services/cash-delivery',
      category: 'cashDelivery',
      keywords: ['cash', 'delivery', 'money', 'emergency', 'urgent', '现金', '配送', '钱', '紧急', '急需']
    },
    {
      id: '5',
      nameKey: 'carBatteryReplacement',
      descriptionKey: 'carBatteryReplacementDesc',
      price: 'RM 299',
      icon: 'battery-change',
      route: '/services/battery-change',
      category: 'battery',
      keywords: ['battery', 'replacement', 'installation', 'car', 'power', '电池', '更换', '安装', '汽车', '电力']
    },
    {
      id: '6',
      nameKey: 'premiumCarWash',
      descriptionKey: 'premiumCarWashDesc',
      price: 'RM 159',
      icon: 'car-wash',
      route: '/services/car-wash',
      category: 'carWash',
      keywords: ['wash', 'clean', 'car', 'exterior', 'interior', '洗车', '清洁', '汽车', '外部', '内部']
    },
    {
      id: '7',
      nameKey: 'carDetailingWax',
      descriptionKey: 'carDetailingWaxDesc',
      price: 'RM 399',
      icon: 'detailing',
      route: '/services/detailing',
      category: 'detailing',
      keywords: ['detailing', 'wax', 'polish', 'coating', 'shine', '美容', '打蜡', '抛光', '镀膜', '光泽']
    },
    {
      id: '8',
      nameKey: 'currencyExchangeService',
      descriptionKey: 'currencyExchangeServiceDesc',
      price: 'RM 25',
      icon: 'currency-exchange',
      route: '/services/currency-exchange',
      category: 'currencyExchange',
      keywords: ['currency', 'exchange', 'foreign', 'money', 'travel', '货币', '兑换', '外币', '钱', '旅行']
    },
    {
      id: '9',
      nameKey: 'doctorHomeVisit',
      descriptionKey: 'doctorHomeVisitDesc',
      price: 'RM 299',
      icon: 'doctor-visit',
      route: '/services/doctor-home-visit',
      category: 'healthcare',
      keywords: ['doctor', 'home', 'visit', 'medical', 'consultation', '医生', '上门', '访问', '医疗', '咨询']
    },
    {
      id: '10',
      nameKey: 'liveDoctorChat',
      descriptionKey: 'liveDoctorChatDesc',
      price: 'RM 89',
      icon: 'doctor-chat',
      route: '/services/live-doctor-chat',
      category: 'healthcare',
      keywords: ['doctor', 'chat', 'online', 'consultation', 'text', '医生', '聊天', '在线', '咨询', '文字']
    },
    {
      id: '11',
      nameKey: 'videoConsultation',
      descriptionKey: 'videoConsultationDesc',
      price: 'RM 149',
      icon: 'video-consultation',
      route: '/services/video-consultation',
      category: 'healthcare',
      keywords: ['video', 'consultation', 'doctor', 'call', 'medical', '视频', '咨询', '医生', '通话', '医疗']
    },
    {
      id: '12',
      nameKey: 'ambulanceService',
      descriptionKey: 'ambulanceServiceDesc',
      price: 'RM 499',
      icon: 'ambulance',
      route: '/services/ambulance',
      category: 'healthcare',
      keywords: ['ambulance', 'emergency', 'medical', 'transport', 'urgent', '救护车', '紧急', '医疗', '运输', '急救']
    },
    {
      id: '13',
      nameKey: 'medicationDelivery',
      descriptionKey: 'medicationDeliveryDesc',
      price: 'RM 49',
      icon: 'medication-delivery',
      route: '/services/medication-delivery',
      category: 'healthcare',
      keywords: ['medication', 'delivery', 'prescription', 'pharmacy', 'medicine', '药品', '配送', '处方', '药房', '药物']
    },
    {
      id: '14',
      nameKey: 'dentalConsultation',
      descriptionKey: 'dentalConsultationDesc',
      price: 'RM 199',
      icon: 'dental',
      route: '/services/dental-consultation',
      category: 'dental',
      keywords: ['dental', 'consultation', 'teeth', 'dentist', 'oral', '牙科', '咨询', '牙齿', '牙医', '口腔']
    },
    {
      id: '15',
      nameKey: 'dentalCleaning',
      descriptionKey: 'dentalCleaningDesc',
      price: 'RM 299',
      icon: 'dental',
      route: '/services/dental-cleaning',
      category: 'dental',
      keywords: ['dental', 'cleaning', 'hygiene', 'plaque', 'tartar', '牙科', '清洁', '卫生', '牙菌斑', '牙垢']
    },
    {
      id: '16',
      nameKey: 'dentalFilling',
      descriptionKey: 'dentalFillingDesc',
      price: 'RM 399',
      icon: 'dental',
      route: '/services/dental-filling',
      category: 'dental',
      keywords: ['dental', 'filling', 'cavity', 'restoration', 'tooth', '牙科', '补牙', '蛀牙', '修复', '牙齿']
    },
    {
      id: '17',
      nameKey: 'privateTutoring',
      descriptionKey: 'privateTutoringDesc',
      price: 'RM 199',
      icon: 'education',
      route: '/services/private-tutoring',
      category: 'education',
      keywords: ['tutor', 'teaching', 'learning', 'education', 'school', 'study', 'academic']
    },
    {
      id: '18',
      nameKey: 'fitnessInstructor',
      descriptionKey: 'fitnessInstructorDesc',
      price: 'RM 149',
      icon: 'education',
      route: '/services/fitness-instructor',
      category: 'education',
      keywords: ['fitness', 'trainer', 'workout', 'exercise', 'gym', 'personal']
    },
    {
      id: '19',
      nameKey: 'badminton',
      descriptionKey: 'badmintonDesc',
      price: 'RM 189',
      icon: 'education',
      route: '/services/badminton',
      category: 'education',
      keywords: ['badminton', 'racket', 'sport', 'court', 'shuttle', 'coaching', 'lessons']
    },
    {
      id: '20',
      nameKey: 'hairStyling',
      descriptionKey: 'hairStylingDesc',
      price: 'RM 149',
      icon: 'beauty',
      route: '/services/hair-styling',
      category: 'beauty',
      keywords: ['hair', 'cut', 'style', 'salon', 'haircut', 'hairstyle']
    },
    {
      id: '21',
      nameKey: 'massage',
      descriptionKey: 'massageDesc',
      price: 'RM 199',
      icon: 'beauty',
      route: '/services/massage',
      category: 'beauty',
      keywords: ['massage', 'therapy', 'relaxation', 'spa', 'body', 'stress']
    },
    {
      id: '22',
      nameKey: 'spaPackage',
      descriptionKey: 'spaPackageDesc',
      price: 'RM 299',
      icon: 'beauty',
      route: '/services/spa-package',
      category: 'beauty',
      keywords: ['spa', 'wellness', 'relaxation', 'treatment', 'package', 'pampering']
    },
    {
      id: '23',
      nameKey: 'manicurePedicure',
      descriptionKey: 'manicurePedicureDesc',
      price: 'RM 129',
      icon: 'beauty',
      route: '/services/manicure-pedicure',
      category: 'beauty',
      keywords: ['nails', 'manicure', 'pedicure', 'polish', 'hands', 'feet']
    }
  ];

  // Reorganized categories - 7 per row, then Cash Delivery, Currency Exchange, Healthcare, and Dental on second row
  const categories = [
    // First row (7 items)
    { titleKey: "engineCare", icon: "engine", route: "/services/categories/engine" },
    { titleKey: "tiresWheels", icon: "tire-repair", route: "/services/categories/tires" },
    { titleKey: "oilServices", icon: "oil-change", route: "/services/categories/oil" },
    { titleKey: "emergency", icon: "emergency", route: "/services/categories/emergency" },
    { titleKey: "diagnostics", icon: "diagnostics", route: "/services/categories/diagnostics" },
    { titleKey: "batteryServices", icon: "battery-change", route: "/services/categories/battery" },
    { titleKey: "carWash", icon: "car-wash", route: "/services/categories/car-wash" },
    // Second row (5 items)
    { titleKey: "detailing", icon: "detailing", route: "/services/categories/detailing" },
    { titleKey: "cashDelivery", icon: "cash-delivery", route: "/services/categories/cash-delivery" },
    { titleKey: "currencyExchange", icon: "currency-exchange", route: "/services/categories/currency-exchange" },
    { titleKey: "healthcare", icon: "healthcare", route: "/services/categories/healthcare" },
    { titleKey: "dental", icon: "dental", route: "/services/categories/dental" },
    { titleKey: "education", icon: "education", route: "/services/categories/education" },
    { titleKey: "beauty", icon: "beauty", route: "/services/categories/beauty" },
  ];

  // Filter services based on search query
  const getFilteredServices = () => {
    if (!searchQuery.trim()) {
      return popularServices;
    }

    const query = normalizeText(searchQuery);
    return popularServices.filter(service => {
      // Get translated name and description
      const serviceName = normalizeText(t(service.nameKey as any));
      const serviceDescription = normalizeText(t(service.descriptionKey as any));
      
      // Check if query matches name, description, or keywords
      const nameMatch = serviceName.includes(query);
      const descriptionMatch = serviceDescription.includes(query);
      const keywordMatch = service.keywords.some(keyword => normalizeText(keyword).includes(query));
      
      // Check if query matches category
      const categoryMatch = service.category && 
        normalizeText(t(`${service.category}Services` as any)).includes(query);
      
      return nameMatch || descriptionMatch || keywordMatch || categoryMatch;
    });
  };

  const handleSearch = (text: string) => {
    setSearchQuery(text);
  };

  const handleFilter = () => {
    Alert.alert(
      t('filterServices'),
      t('chooseFilterOptions'),
      [
        { text: t('priceLowToHigh'), onPress: () => sortServices('price-asc') },
        { text: t('priceHighToLow'), onPress: () => sortServices('price-desc') },
        { text: t('nameAToZ'), onPress: () => sortServices('name-asc') },
        { text: t('nameZToA'), onPress: () => sortServices('name-desc') },
        { text: t('cancel'), style: 'cancel' },
      ]
    );
  };

  const sortServices = (sortType: string) => {
    const services = getFilteredServices();
    let sortedServices = [...services];

    switch (sortType) {
      case 'price-asc':
        sortedServices.sort((a, b) => {
          const priceA = parseInt(a.price.replace('RM ', ''));
          const priceB = parseInt(b.price.replace('RM ', ''));
          return priceA - priceB;
        });
        break;
      case 'price-desc':
        sortedServices.sort((a, b) => {
          const priceA = parseInt(a.price.replace('RM ', ''));
          const priceB = parseInt(b.price.replace('RM ', ''));
          return priceB - priceA;
        });
        break;
      case 'name-asc':
        sortedServices.sort((a, b) => t(a.nameKey as any).localeCompare(t(b.nameKey as any)));
        break;
      case 'name-desc':
        sortedServices.sort((a, b) => t(b.nameKey as any).localeCompare(t(a.nameKey as any)));
        break;
    }

    setFilteredServices(sortedServices);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setFilteredServices([]);
  };

  const servicesToShow = filteredServices.length > 0 ? filteredServices : getFilteredServices();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>{t('services')}</Text>
        </View>

        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Search size={20} color={colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder={t('searchForServices')}
              placeholderTextColor={colors.textTertiary}
              value={searchQuery}
              onChangeText={handleSearch}
            />
          </View>
          <Pressable style={styles.filterButton} onPress={handleFilter}>
            <Filter size={20} color="white" />
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeader}>{t('categories')}</Text>
          <View style={styles.categoriesContainer}>
            <View style={styles.categoriesGrid}>
              {categories.map((category, index) => (
                <ServiceCategoryCard 
                  key={index}
                  title={t(category.titleKey as any)} 
                  icon={category.icon}
                  onPress={() => router.push(category.route)}
                />
              ))}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeader}>
            {searchQuery ? `${t('searchResults')} (${servicesToShow.length})` : t('popularServices')}
          </Text>
          
          {servicesToShow.length === 0 ? (
            <View style={styles.noResultsContainer}>
              <Text style={styles.noResultsText}>
                {t('noServicesFound')} "{searchQuery}"
              </Text>
              <Pressable style={styles.clearSearchButton} onPress={clearSearch}>
                <Text style={styles.clearSearchText}>{t('clearSearch')}</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.popularContainer}>
              {servicesToShow.map(service => (
                <Pressable 
                  key={service.id} 
                  style={styles.serviceItem}
                  onPress={() => router.push(service.route)}
                >
                  <View style={styles.serviceIcon}>
                    <Search size={24} color={colors.primary} />
                  </View>
                  <View style={styles.serviceDetails}>
                    <Text style={styles.serviceName}>{t(service.nameKey as any)}</Text>
                    <Text style={styles.serviceDescription}>{t(service.descriptionKey as any)}</Text>
                  </View>
                  <Text style={styles.servicePrice}>{service.price}</Text>
                  <Pressable style={styles.viewButton}>
                    <ArrowRight size={20} color={colors.primary} />
                  </Pressable>
                </Pressable>
              ))}
            </View>
          )}

          {searchQuery && (
            <Pressable style={styles.clearSearchButton} onPress={clearSearch}>
              <Text style={styles.clearSearchText}>{t('clearSearch')}</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
      <ChatWidget />
    </SafeAreaView>
  );
}