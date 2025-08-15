import { useLanguage } from '@/context/LanguageContext';

interface ServiceMatch {
  name: string;
  nameKey: string;
  price: string;
  route: string;
  confidence: number;
}

export const useAIServiceMatcher = () => {
  const { t } = useLanguage();

  const services = [
    // Automotive Services
    { nameKey: 'standardOilChange', price: 'RM 249', route: '/services/oil-change', keywords: ['oil', 'change', 'maintenance', 'engine', 'filter', '机油', '更换', '保养'] },
    { nameKey: 'tireRotationPressure', price: 'RM 189', route: '/services/tire-pressure', keywords: ['tire', 'pressure', 'rotation', 'wheel', 'balance', '轮胎', '气压', '换位'] },
    { nameKey: 'emergencyJumpStart', price: 'RM 149', route: '/services/jump-start', keywords: ['battery', 'jump', 'start', 'dead', 'emergency', '电池', '搭电', '启动'] },
    { nameKey: 'carBatteryReplacement', price: 'RM 299', route: '/services/battery-change', keywords: ['battery', 'replacement', 'install', 'new', '电池', '更换', '安装'] },
    { nameKey: 'premiumCarWash', price: 'RM 159', route: '/services/car-wash', keywords: ['wash', 'clean', 'car', 'exterior', 'interior', '洗车', '清洁'] },
    { nameKey: 'carDetailingWax', price: 'RM 399', route: '/services/detailing', keywords: ['detail', 'wax', 'polish', 'coating', '美容', '打蜡', '抛光'] },
    
    // Healthcare Services
    { nameKey: 'doctorHomeVisit', price: 'RM 299', route: '/services/doctor-home-visit', keywords: ['doctor', 'home', 'visit', 'medical', 'consultation', '医生', '上门'] },
    { nameKey: 'liveDoctorChat', price: 'RM 89', route: '/services/live-doctor-chat', keywords: ['doctor', 'chat', 'online', 'text', 'consultation', '医生', '聊天', '在线'] },
    { nameKey: 'videoConsultation', price: 'RM 149', route: '/services/video-consultation', keywords: ['video', 'call', 'doctor', 'consultation', '视频', '通话', '医生'] },
    { nameKey: 'ambulanceService', price: 'RM 499', route: '/services/ambulance', keywords: ['ambulance', 'emergency', 'transport', 'medical', '救护车', '紧急', '运输'] },
    { nameKey: 'medicationDelivery', price: 'RM 49', route: '/services/medication-delivery', keywords: ['medication', 'delivery', 'prescription', 'pharmacy', '药品', '配送'] },
    
    // Dental Services
    { nameKey: 'dentalConsultation', price: 'RM 199', route: '/services/dental-consultation', keywords: ['dental', 'teeth', 'dentist', 'consultation', '牙科', '牙齿', '咨询'] },
    { nameKey: 'dentalCleaning', price: 'RM 299', route: '/services/dental-cleaning', keywords: ['dental', 'cleaning', 'hygiene', 'plaque', '牙科', '清洁', '卫生'] },
    { nameKey: 'dentalFilling', price: 'RM 399', route: '/services/dental-filling', keywords: ['dental', 'filling', 'cavity', 'tooth', '补牙', '蛀牙'] },
    
    // Cash & Currency Services
    { nameKey: 'cashDeliveryService', price: 'RM 99', route: '/services/cash-delivery', keywords: ['cash', 'delivery', 'money', 'emergency', '现金', '配送', '钱'] },
    { nameKey: 'currencyExchangeService', price: 'RM 25', route: '/services/currency-exchange', keywords: ['currency', 'exchange', 'foreign', 'travel', '货币', '兑换', '外币'] },
    
    // Beauty Services
    { nameKey: 'hairStyling', price: 'RM 149', route: '/services/hair-styling', keywords: ['hair', 'cut', 'style', 'salon', '理发', '发型', '造型'] },
    { nameKey: 'massage', price: 'RM 199', route: '/services/massage', keywords: ['massage', 'therapy', 'relaxation', 'spa', '按摩', '疗法', '放松'] },
    { nameKey: 'manicurePedicure', price: 'RM 129', route: '/services/manicure-pedicure', keywords: ['nails', 'manicure', 'pedicure', 'polish', '美甲', '指甲'] },
    { nameKey: 'facialTreatment', price: 'RM 179', route: '/services/facial-treatment', keywords: ['facial', 'skin', 'treatment', 'skincare', '面部', '皮肤', '护理'] },
    
    // Education Services
    { nameKey: 'privateTutoring', price: 'RM 199', route: '/services/private-tutoring', keywords: ['tutor', 'teaching', 'education', 'learning', '家教', '教学', '教育'] },
    { nameKey: 'fitnessInstructor', price: 'RM 149', route: '/services/fitness-instructor', keywords: ['fitness', 'trainer', 'workout', 'exercise', '健身', '教练', '锻炼'] },
    { nameKey: 'languageLessons', price: 'RM 149', route: '/services/language-lessons', keywords: ['language', 'lessons', 'learning', 'english', '语言', '课程', '学习'] },
  ];

  const matchServices = (query: string): ServiceMatch[] => {
    const normalizedQuery = query.toLowerCase().trim();
    const matches: ServiceMatch[] = [];

    services.forEach(service => {
      let confidence = 0;
      const serviceName = t(service.nameKey as any).toLowerCase();
      
      // Exact name match
      if (serviceName.includes(normalizedQuery)) {
        confidence += 0.8;
      }
      
      // Keyword matching
      const keywordMatches = service.keywords.filter(keyword => 
        normalizedQuery.includes(keyword.toLowerCase()) || 
        keyword.toLowerCase().includes(normalizedQuery)
      );
      
      if (keywordMatches.length > 0) {
        confidence += (keywordMatches.length / service.keywords.length) * 0.6;
      }
      
      // Partial word matching
      const queryWords = normalizedQuery.split(' ');
      const nameWords = serviceName.split(' ');
      
      queryWords.forEach(queryWord => {
        nameWords.forEach(nameWord => {
          if (nameWord.includes(queryWord) || queryWord.includes(nameWord)) {
            confidence += 0.2;
          }
        });
      });

      if (confidence > 0.3) {
        matches.push({
          name: t(service.nameKey as any),
          nameKey: service.nameKey,
          price: service.price,
          route: service.route,
          confidence
        });
      }
    });

    return matches
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 3); // Return top 3 matches
  };

  const getServiceSuggestions = (category?: string): string[] => {
    switch (category?.toLowerCase()) {
      case 'automotive':
      case 'car':
        return ['Oil change service', 'Tire pressure check', 'Battery replacement', 'Car wash'];
      case 'healthcare':
      case 'medical':
        return ['Doctor home visit', 'Video consultation', 'Medication delivery', 'Lab tests'];
      case 'dental':
        return ['Dental consultation', 'Dental cleaning', 'Dental filling', 'Emergency dental'];
      case 'beauty':
        return ['Hair styling', 'Massage therapy', 'Facial treatment', 'Nail services'];
      case 'education':
        return ['Private tutoring', 'Language lessons', 'Fitness training', 'Skills workshop'];
      case 'emergency':
        return ['Jump start', 'Fuel delivery', 'Lockout service', 'Emergency assistance'];
      default:
        return ['Browse all services', 'Popular services', 'Emergency help', 'Book appointment'];
    }
  };

  return {
    matchServices,
    getServiceSuggestions
  };
};