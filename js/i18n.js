/**
 * Jeser Platform - Internationalization (i18n)
 * نظام دعم اللغتين العربية والإنجليزية
 */

import { StorageKeys } from './config.js';

const translations = {
    ar: {
        // Navigation
        nav: {
            home: 'الرئيسية',
            marketplace: 'المهام',
            dashboard: 'لوحة التحكم',
            about: 'من نحن',
            login: 'تسجيل الدخول',
            register: 'إنشاء حساب',
            logout: 'تسجيل الخروج',
            profile: 'الملف الشخصي'
        },
        
        // Hero Section
        hero: {
            title: 'جسر بين طموحك وسوق العمل',
            subtitle: 'وظائف قصيرة، فرص حقيقية، تجربة مميزة',
            cta: 'ابدأ الآن',
            explore: 'استكشف المهام'
        },
        
        // Stats
        stats: {
            students: 'طالب',
            businesses: 'شركة',
            completedTasks: 'مهمة مكتملة',
            satisfaction: 'نسبة الرضا'
        },
        
        // Features
        features: {
            title: 'لماذا جسر؟',
            smartMatch: {
                title: 'مطابقة ذكية',
                desc: 'خوارزمية متقدمة تربطك بالمهام المناسبة لمهاراتك'
            },
            flexHours: {
                title: 'ساعات مرنة',
                desc: 'اعمل في وقتك المناسب حول جدولك الدراسي'
            },
            realExperience: {
                title: 'خبرة حقيقية',
                desc: 'ابنِ بورتفوليو مهني من مشاريع واقعية'
            },
            certificates: {
                title: 'شهادات رقمية',
                desc: 'احصل على شهادات معتمدة عند إتمام كل مهمة'
            },
            fairPay: {
                title: 'أجر عادل',
                desc: 'حدد قيمتك الحقيقية واحصل على ما تستحق'
            },
            networking: {
                title: 'بناء علاقات',
                desc: 'تواصل مع شركات ناشئة وقادة في الصناعة'
            }
        },
        
        // How it works
        howItWorks: {
            title: 'كيف يعمل؟',
            step1: {
                title: 'سجّل حسابك',
                desc: 'اختر دورك كمstudent أو company'
            },
            step2: {
                title: 'أكمل ملفك',
                desc: 'أضف مهاراتك وخبراتك'
            },
            step3: {
                title: 'ابحث عن المهام',
                desc: 'تصفح المهام المناسبة لك'
            },
            step4: {
                title: 'اعمل وارتبح',
                desc: 'سلّم عملك واحصل على تقييمك'
            }
        },
        
        // Matching Algorithm
        matching: {
            title: 'خوارزمية المطابقة',
            subtitle: 'نستخدم الذكاء الاصطناعي لربطك بأفضل الفرص',
            howWorks: 'كيف تعمل؟',
            input: 'المدخلات',
            output: 'المخرجات',
            inputDesc: 'نأخذ مهاراتك ونقارنها بالمهام المتاحة',
            outputDesc: 'تحصل على قائمة مهام مرتبة حسب نسبة التطابق'
        },
        
        // Categories
        categories: {
            title: 'فئات المهام',
            all: 'الكل',
            design: 'تصميم',
            development: 'تطوير',
            marketing: 'تسويق',
            writing: 'كتابة',
            data: 'بيانات',
            other: 'أخرى'
        },
        
        // Task Card
        task: {
            budget: 'الميزانية',
            duration: 'المدة',
            skills: 'المهارات المطلوبة',
            applicants: 'مقدمين',
            apply: 'تقدم الآن',
            viewDetails: 'عرض التفاصيل',
            matched: 'تطابق',
            open: 'متاح',
            inProgress: 'قيد التنفيذ',
            completed: 'مكتمل'
        },
        
        // Dashboard
        dashboard: {
            welcome: 'مرحباً',
            availableTasks: 'المهام المتاحة',
            myApplications: 'طلباتي',
            myCertificates: 'شهاداتي',
            postedTasks: 'المهام المنشورة',
            applicants: 'المتقدمين',
            earnings: 'الأرباح',
            rating: 'التقييم'
        },
        
        // Forms
        forms: {
            name: 'الاسم',
            email: 'البريد الإلكتروني',
            password: 'كلمة المرور',
            confirmPassword: 'تأكيد كلمة المرور',
            university: 'الجامعة',
            major: 'التخصص',
            companyName: 'اسم الشركة',
            industry: 'المجال',
            skills: 'المهارات',
            selectSkills: 'اختر مهاراتك',
            taskTitle: 'عنوان المهمة',
            taskDescription: 'وصف المهمة',
            taskBudget: 'الميزانية',
            taskDuration: 'مدة التنفيذ',
            submit: 'إرسال',
            cancel: 'إلغاء',
            save: 'حفظ',
            required: 'حقل مطلوب',
            invalidEmail: 'بريد إلكتروني غير صالح',
            passwordWeak: 'كلمة المرور ضعيفة'
        },
        
        // Auth
        auth: {
            loginTitle: 'تسجيل الدخول',
            registerTitle: 'إنشاء حساب جديد',
            noAccount: 'ليس لديك حساب؟',
            haveAccount: 'لديك حساب بالفعل؟',
            studentAccount: 'حساب طالب',
            businessAccount: 'حساب شركة',
            continueAs: 'تابع كـ'
        },
        
        // Messages
        messages: {
            success: 'تم بنجاح',
            error: 'حدث خطأ',
            loading: 'جاري التحميل...',
            noResults: 'لا توجد نتائج',
            confirmDelete: 'هل أنت متأكد من الحذف؟',
            saved: 'تم الحفظ بنجاح'
        },
        
        // Footer
        footer: {
            rights: 'جميع الحقوق محفوظة',
            contact: 'تواصل معنا',
            terms: 'الشروط والأحكام',
            privacy: 'سياسة الخصوصية'
        }
    },
    
    en: {
        nav: {
            home: 'Home',
            marketplace: 'Marketplace',
            dashboard: 'Dashboard',
            about: 'About Us',
            login: 'Login',
            register: 'Sign Up',
            logout: 'Logout',
            profile: 'Profile'
        },
        hero: {
            title: 'Bridge Your Ambition to the Job Market',
            subtitle: 'Short tasks, real opportunities, remarkable experience',
            cta: 'Get Started',
            explore: 'Explore Tasks'
        },
        stats: {
            students: 'Students',
            businesses: 'Businesses',
            completedTasks: 'Completed Tasks',
            satisfaction: 'Satisfaction Rate'
        },
        features: {
            title: 'Why Jeser?',
            smartMatch: {
                title: 'Smart Matching',
                desc: 'Advanced algorithm connecting you with suitable tasks'
            },
            flexHours: {
                title: 'Flexible Hours',
                desc: 'Work on your own time around your study schedule'
            },
            realExperience: {
                title: 'Real Experience',
                desc: 'Build a professional portfolio from real projects'
            },
            certificates: {
                title: 'Digital Certificates',
                desc: 'Get certified upon completing each task'
            },
            fairPay: {
                title: 'Fair Pay',
                desc: 'Set your value and get what you deserve'
            },
            networking: {
                title: 'Build Relationships',
                desc: 'Connect with startups and industry leaders'
            }
        },
        howItWorks: {
            title: 'How It Works',
            step1: { title: 'Create Account', desc: 'Choose your role as student or company' },
            step2: { title: 'Complete Profile', desc: 'Add your skills and experience' },
            step3: { title: 'Browse Tasks', desc: 'Find tasks that match you' },
            step4: { title: 'Work & Earn', desc: 'Deliver work and get rated' }
        },
        matching: {
            title: 'Matching Algorithm',
            subtitle: 'We use AI to connect you with the best opportunities',
            howWorks: 'How it works?',
            input: 'Input',
            output: 'Output',
            inputDesc: 'We take your skills and compare with available tasks',
            outputDesc: 'You get a ranked list of tasks by match percentage'
        },
        categories: {
            title: 'Task Categories',
            all: 'All',
            design: 'Design',
            development: 'Development',
            marketing: 'Marketing',
            writing: 'Writing',
            data: 'Data',
            other: 'Other'
        },
        task: {
            budget: 'Budget',
            duration: 'Duration',
            skills: 'Required Skills',
            applicants: 'Applicants',
            apply: 'Apply Now',
            viewDetails: 'View Details',
            matched: 'Match',
            open: 'Open',
            inProgress: 'In Progress',
            completed: 'Completed'
        },
        dashboard: {
            welcome: 'Welcome',
            availableTasks: 'Available Tasks',
            myApplications: 'My Applications',
            myCertificates: 'My Certificates',
            postedTasks: 'Posted Tasks',
            applicants: 'Applicants',
            earnings: 'Earnings',
            rating: 'Rating'
        },
        forms: {
            name: 'Name',
            email: 'Email',
            password: 'Password',
            confirmPassword: 'Confirm Password',
            university: 'University',
            major: 'Major',
            companyName: 'Company Name',
            industry: 'Industry',
            skills: 'Skills',
            selectSkills: 'Select your skills',
            taskTitle: 'Task Title',
            taskDescription: 'Task Description',
            taskBudget: 'Budget',
            taskDuration: 'Duration',
            submit: 'Submit',
            cancel: 'Cancel',
            save: 'Save',
            required: 'Required field',
            invalidEmail: 'Invalid email',
            passwordWeak: 'Weak password'
        },
        auth: {
            loginTitle: 'Login',
            registerTitle: 'Create Account',
            noAccount: "Don't have an account?",
            haveAccount: 'Already have an account?',
            studentAccount: 'Student Account',
            businessAccount: 'Business Account',
            continueAs: 'Continue as'
        },
        messages: {
            success: 'Success',
            error: 'Error occurred',
            loading: 'Loading...',
            noResults: 'No results found',
            confirmDelete: 'Are you sure?',
            saved: 'Saved successfully'
        },
        footer: {
            rights: 'All rights reserved',
            contact: 'Contact Us',
            terms: 'Terms & Conditions',
            privacy: 'Privacy Policy'
        }
    }
};

class I18n {
    constructor() {
        this.currentLang = localStorage.getItem(StorageKeys.language) || 
                          (navigator.language?.startsWith('ar') ? 'ar' : 'en');
        this.translations = translations;
    }

    /**
     * الحصول على اللغة الحالية
     */
    getLang() {
        return this.currentLang;
    }

    /**
     * تعيين اللغة
     * @param {string} lang
     */
    setLang(lang) {
        if (['ar', 'en'].includes(lang)) {
            this.currentLang = lang;
            localStorage.setItem(StorageKeys.language, lang);
            document.documentElement.lang = lang;
            document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
            document.body.classList.toggle('rtl', lang === 'ar');
        }
    }

    /**
     * تبديل اللغة
     */
    toggleLang() {
        this.setLang(this.currentLang === 'ar' ? 'en' : 'ar');
    }

    /**
     * الحصول على نص مترجم
     * @param {string} key - مفتاح الترجمة (مثل: nav.home)
     * @param {Object} params - معاملات للاستبدال
     * @returns {string}
     */
    t(key, params = {}) {
        const keys = key.split('.');
        let value = this.translations[this.currentLang];
        
        for (const k of keys) {
            if (value && typeof value === 'object') {
                value = value[k];
            } else {
                return key;
            }
        }

        if (typeof value !== 'string') {
            return key;
        }

        // استبدال المعاملات
        return value.replace(/\{(\w+)\}/g, (match, param) => {
            return params[param] !== undefined ? params[param] : match;
        });
    }

    /**
     * تحديث جميع العناصر التي تحتوي على data-i18n
     */
    updatePage() {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translated = this.t(key);
            if (translated !== key) {
                element.textContent = translated;
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            const translated = this.t(key);
            if (translated !== key) {
                element.placeholder = translated;
            }
        });

        document.querySelectorAll('[data-i18n-title]').forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            const translated = this.t(key);
            if (translated !== key) {
                element.title = translated;
            }
        });
    }

    /**
     * الحصول على اتجاه النص
     */
    getDirection() {
        return this.currentLang === 'ar' ? 'rtl' : 'ltr';
    }

    /**
     * الحصول على اسم اللغة للعرض
     */
    getLangName() {
        return this.currentLang === 'ar' ? 'العربية' : 'English';
    }

    /**
     * الحصول على emoji للغة
     */
    getLangEmoji() {
        return this.currentLang === 'ar' ? '🇸🇦' : '🇺🇸';
    }
}

// Export singleton instance
const i18n = new I18n();
export default i18n;
export { I18n, translations };
