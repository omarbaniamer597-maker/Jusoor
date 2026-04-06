/**
 * Jeser Platform - Firebase Configuration
 * إعدادات Firebase للاتصال بقاعدة البيانات
 */
const FirebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "jeser-platform.firebaseapp.com",
    projectId: "jeser-platform",
    storageBucket: "jeser-platform.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};

/**
 * إعدادات التطبيق العامة
 */
const AppConfig = {
    name: 'Jeser',
    tagline: 'Career Catalyst',
    version: '1.0.0',
    minimumMatchPercentage: 70,
    supportedSkills: [
        'JavaScript', 'React', 'Node.js', 'Python', 'Django', 'Flask',
        'UI/UX', 'Figma', 'Adobe XD', 'Photoshop', 'Illustrator',
        'Flutter', 'React Native', 'iOS', 'Android',
        'MongoDB', 'PostgreSQL', 'MySQL', 'Firebase',
        'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes',
        'HTML', 'CSS', 'SASS', 'Tailwind', 'Bootstrap',
        'Git', 'CI/CD', 'Agile', 'Scrum',
        'Marketing', 'SEO', 'Content Writing', 'Copywriting',
        'Data Analysis', 'Machine Learning', 'AI', 'Python',
        'Video Editing', 'Motion Graphics', 'Animation',
        'Arabic', 'English', 'Translation'
    ],
    taskDurations: [
        { value: '1-week', labelAr: 'أسبوع واحد', labelEn: '1 Week' },
        { value: '2-weeks', labelAr: 'أسبوعان', labelEn: '2 Weeks' },
        { value: '3-weeks', labelAr: '3 أسابيع', labelEn: '3 Weeks' },
        { value: '4-weeks', labelAr: '4 أسابيع', labelEn: '4 Weeks' }
    ],
    industries: [
        { value: 'technology', labelAr: 'تكنولوجيا المعلومات', labelEn: 'Information Technology' },
        { value: 'marketing', labelAr: 'التسويق والإعلان', labelEn: 'Marketing & Advertising' },
        { value: 'finance', labelAr: 'المالية والتمويل', labelEn: 'Finance & Banking' },
        { value: 'healthcare', labelAr: 'الرعاية الصحية', labelEn: 'Healthcare' },
        { value: 'education', labelAr: 'التعليم', labelEn: 'Education' },
        { value: 'ecommerce', labelAr: 'التجارة الإلكترونية', labelEn: 'E-commerce' },
        { value: 'media', labelAr: 'الوسائط والإبداع', labelEn: 'Media & Creative' },
        { value: 'other', labelAr: 'أخرى', labelEn: 'Other' }
    ]
};

/**
 * مفاتيح localStorage
 */
const StorageKeys = {
    currentUser: 'jeser_current_user',
    language: 'jeser_language',
    theme: 'jeser_theme',
    sidebarCollapsed: 'jeser_sidebar_collapsed'
};

export { FirebaseConfig, AppConfig, StorageKeys };
