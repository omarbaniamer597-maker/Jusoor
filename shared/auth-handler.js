/**
 * Jeser Platform - Authentication Handler
 * نظام المصادقة: تسجيل، دخول، إدارة الحالة
 */

import firebaseDB from './firebase.js';
import { StorageKeys } from './config.js';

class AuthHandler {
    constructor() {
        this.currentUser = null;
        this.listeners = [];
        this.init();
    }

    /**
     * تهيئة نظام المصادقة
     */
    init() {
        // محاولة استعادة المستخدم الحالي من localStorage
        const savedUser = localStorage.getItem(StorageKeys.currentUser);
        if (savedUser) {
            try {
                this.currentUser = JSON.parse(savedUser);
            } catch (e) {
                localStorage.removeItem(StorageKeys.currentUser);
            }
        }
    }

    /**
     * تشفير كلمة المرور (محاكاة - في الإنتاج استخدم bcrypt أو Firebase Auth)
     * @param {string} password - كلمة المرور
     * @returns {string}
     */
    hashPassword(password) {
        // دالة تشفير بسيطة للعرض (MD5-like simulation)
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return 'hash_' + Math.abs(hash).toString(16);
    }

    /**
     * التحقق من قوة كلمة المرور
     * @param {string} password - كلمة المرور
     * @returns {Object} { isValid, errors, strength }
     */
    validatePassword(password) {
        const errors = [];
        let strength = 0;

        if (password.length < 8) {
            errors.push('كلمة المرور يجب أن تكون 8 أحرف على الأقل');
        } else {
            strength += 25;
        }

        if (!/[a-z]/.test(password)) {
            errors.push('يجب أن تحتوي على حرف صغير واحد على الأقل');
        } else {
            strength += 25;
        }

        if (!/[A-Z]/.test(password)) {
            errors.push('يجب أن تحتوي على حرف كبير واحد على الأقل');
        } else {
            strength += 25;
        }

        if (!/[0-9]/.test(password)) {
            errors.push('يجب أن تحتوي على رقم واحد على الأقل');
        } else {
            strength += 25;
        }

        return {
            isValid: errors.length === 0,
            errors,
            strength // 0-100
        };
    }

    /**
     * التحقق من صحة البريد الإلكتروني
     * @param {string} email
     * @returns {boolean}
     */
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * تسجيل مستخدم جديد
     * @param {string} email - البريد الإلكتروني
     * @param {string} password - كلمة المرور
     * @param {Object} userData - بيانات إضافية
     * @returns {Promise<Object>}
     */
    async register(email, password, userData) {
        // التحقق من البريد
        if (!this.validateEmail(email)) {
            throw new Error('البريد الإلكتروني غير صالح');
        }

        // التحقق من كلمة المرور
        const passwordValidation = this.validatePassword(password);
        if (!passwordValidation.isValid) {
            throw new Error(passwordValidation.errors.join('\n'));
        }

        // التحقق من عدم وجود مستخدم بنفس البريد
        const existingUsers = await firebaseDB.query('users', 'email', email);
        if (existingUsers.length > 0) {
            throw new Error('يوجد حساب بهذا البريد الإلكتروني');
        }

        // التحقق من اختيار الدور
        if (!userData.type || !['student', 'business'].includes(userData.type)) {
            throw new Error('يرجى اختيار نوع الحساب');
        }

        // إنشاء بيانات المستخدم
        const user = {
            id: firebaseDB.generateId(),
            email,
            passwordHash: this.hashPassword(password),
            type: userData.type,
            name: userData.name || '',
            createdAt: new Date().toISOString(),
            isActive: true
        };

        // إضافة البيانات الخاصة بالنوع
        if (userData.type === 'student') {
            Object.assign(user, {
                university: userData.university || '',
                major: userData.major || '',
                graduationYear: userData.graduationYear || new Date().getFullYear() + 2,
                skills: userData.skills || [],
                bio: userData.bio || '',
                avatar: '',
                rating: 0,
                reviewCount: 0,
                completedTasks: 0,
                certificates: []
            });
        } else {
            Object.assign(user, {
                companyName: userData.companyName || '',
                industry: userData.industry || '',
                website: userData.website || '',
                description: userData.description || '',
                logo: '',
                rating: 0,
                reviewCount: 0,
                postedTasks: 0
            });
        }

        // حفظ في قاعدة البيانات
        await firebaseDB.set('users', user.id, user);

        // تسجيل الدخول تلقائياً
        this.setCurrentUser(user);
        
        return user;
    }

    /**
     * تسجيل الدخول
     * @param {string} email
     * @param {string} password
     * @returns {Promise<Object>}
     */
    async login(email, password) {
        if (!this.validateEmail(email)) {
            throw new Error('البريد الإلكتروني غير صالح');
        }

        if (!password) {
            throw new Error('يرجى إدخال كلمة المرور');
        }

        const users = await firebaseDB.query('users', 'email', email);
        
        if (users.length === 0) {
            throw new Error('لا يوجد حساب بهذا البريد الإلكتروني');
        }

        const user = users[0];
        const passwordHash = this.hashPassword(password);

        if (user.passwordHash !== passwordHash) {
            throw new Error('كلمة المرور غير صحيحة');
        }

        if (!user.isActive) {
            throw new Error('هذا الحساب غير نشط');
        }

        this.setCurrentUser(user);
        return user;
    }

    /**
     * تسجيل الخروج
     */
    logout() {
        this.currentUser = null;
        localStorage.removeItem(StorageKeys.currentUser);
        this.notifyListeners(null);
        
        // توجيه للصفحة الرئيسية
        if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
            window.location.href = 'index.html';
        }
    }

    /**
     * الحصول على المستخدم الحالي
     * @returns {Object|null}
     */
    getCurrentUser() {
        return this.currentUser;
    }

    /**
     * تحديث بيانات المستخدم الحالي
     * @param {Object} updates
     * @returns {Promise<void>}
     */
    async updateProfile(updates) {
        if (!this.currentUser) {
            throw new Error('لا يوجد مستخدم مسجل');
        }

        const updatedUser = { ...this.currentUser, ...updates };
        await firebaseDB.update('users', this.currentUser.id, updates);
        this.setCurrentUser(updatedUser);
    }

    /**
     * تعيين المستخدم الحالي
     * @param {Object} user
     */
    setCurrentUser(user) {
        this.currentUser = user;
        localStorage.setItem(StorageKeys.currentUser, JSON.stringify(user));
        this.notifyListeners(user);
    }

    /**
     * الاشتراك في تغييرات حالة المصادقة
     * @param {Function} callback
     * @returns {Function} لإلغاء الاشتراك
     */
    onAuthStateChange(callback) {
        this.listeners.push(callback);
        
        // استدعاء فوراً بال状态 الحالية
        if (this.currentUser) {
            callback(this.currentUser);
        }

        // إرجاع دالة إلغاء الاشتراك
        return () => {
            this.listeners = this.listeners.filter(l => l !== callback);
        };
    }

    /**
     * إشعار جميع المستمعين
     * @param {Object|null} user
     */
    notifyListeners(user) {
        this.listeners.forEach(callback => {
            try {
                callback(user);
            } catch (e) {
                console.error('Auth listener error:', e);
            }
        });
    }

    /**
     * التحقق من تسجيل الدخول
     * @param {string[]} allowedTypes - أنواع الحسابات المسموحة
     * @returns {boolean}
     */
    requireAuth(allowedTypes = []) {
        if (!this.currentUser) {
            window.location.href = 'login.html';
            return false;
        }

        if (allowedTypes.length > 0 && !allowedTypes.includes(this.currentUser.type)) {
            // توجيه حسب نوع الحساب
            if (this.currentUser.type === 'student') {
                window.location.href = 'student-dashboard.html';
            } else {
                window.location.href = 'business-dashboard.html';
            }
            return false;
        }

        return true;
    }
}

// تصدير instance واحد
const authHandler = new AuthHandler();
export default authHandler;
export { AuthHandler };
