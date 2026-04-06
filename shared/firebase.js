/**
 * Jeser Platform - Firebase Operations
 * عمليات Firebase الأساسية (قراءة، كتابة، تحديث، حذف)
 */

import { FirebaseConfig } from './config.js';

class FirebaseDB {
    constructor() {
        this.db = null;
        this.auth = null;
        this.storage = null;
        this.initialized = false;
    }

    /**
     * تهيئة Firebase
     * @returns {Promise<boolean>}
     */
    async init() {
        if (this.initialized) return true;
        
        try {
            // محاكاة Firebase في بيئة التطوير
            // في الإنتاج، سيتم استخدام Firebase SDK الفعلي
            this.db = new MockFirestore();
            this.initialized = true;
            console.log('✅ Firebase initialized (Mock Mode)');
            return true;
        } catch (error) {
            console.error('❌ Firebase init error:', error);
            return false;
        }
    }

    /**
     * الحصول على مستند من.collection
     * @param {string} collection - اسم المجموعة
     * @param {string} id - معرف المستند
     * @returns {Promise<Object|null>}
     */
    async getDoc(collection, id) {
        await this.init();
        return this.db.get(collection, id);
    }

    /**
     * الحصول على جميع المستندات من مجموعة
     * @param {string} collection - اسم المجموعة
     * @param {Object} filters - معايير التصفية
     * @returns {Promise<Array>}
     */
    async getDocs(collection, filters = {}) {
        await this.init();
        return this.db.getAll(collection, filters);
    }

    /**
     * إضافة مستند جديد
     * @param {string} collection - اسم المجموعة
     * @param {Object} data - بيانات المستند
     * @returns {Promise<string>} معرف المستند الجديد
     */
    async addDoc(collection, data) {
        await this.init();
        const id = this.generateId();
        await this.db.set(collection, id, {
            ...data,
            id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
        return id;
    }

    /**
     * تحديث مستند
     * @param {string} collection - اسم المجموعة
     * @param {string} id - معرف المستند
     * @param {Object} data - البيانات الجديدة
     * @returns {Promise<void>}
     */
    async updateDoc(collection, id, data) {
        await this.init();
        await this.db.update(collection, id, {
            ...data,
            updatedAt: new Date().toISOString()
        });
    }

    /**
     * حذف مستند
     * @param {string} collection - اسم المجموعة
     * @param {string} id - معرف المستند
     * @returns {Promise<void>}
     */
    async deleteDoc(collection, id) {
        await this.init();
        await this.db.delete(collection, id);
    }

    /**
     * البحث في المستندات
     * @param {string} collection - اسم المجموعة
     * @param {string} field - الحقل للبحث
     * @param {any} value - قيمة البحث
     * @returns {Promise<Array>}
     */
    async query(collection, field, value) {
        await this.init();
        const docs = await this.getDocs(collection);
        return docs.filter(doc => doc[field] === value);
    }

    /**
     * توليد معرف فريد
     * @returns {string}
     */
    generateId() {
        return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
}

/**
 * Mock Firestore للتطوير المحلي
 * يحاكي سلوك Firebase Firestore باستخدام localStorage
 */
class MockFirestore {
    constructor() {
        this.storagePrefix = 'jeser_firestore_';
        this.initCollections();
    }

    initCollections() {
        const collections = ['users', 'tasks', 'applications', 'reviews', 'certificates'];
        collections.forEach(col => {
            if (!localStorage.getItem(this.storagePrefix + col)) {
                localStorage.setItem(this.storagePrefix + col, JSON.stringify({}));
            }
        });
    }

    getStorageKey(collection) {
        return this.storagePrefix + collection;
    }

    async get(collection, id) {
        const data = JSON.parse(localStorage.getItem(this.getStorageKey(collection)) || '{}');
        return data[id] || null;
    }

    async getAll(collection, filters = {}) {
        const data = JSON.parse(localStorage.getItem(this.getStorageKey(collection)) || '{}');
        let docs = Object.values(data);

        // تطبيق التصفية
        if (filters.where) {
            docs = docs.filter(doc => {
                return filters.where.every(condition => {
                    const value = doc[condition.field];
                    switch (condition.operator) {
                        case '==': return value === condition.value;
                        case '!=': return value !== condition.value;
                        case '>': return value > condition.value;
                        case '<': return value < condition.value;
                        case '>=': return value >= condition.value;
                        case '<=': return value <= condition.value;
                        case 'in': return condition.value.includes(value);
                        case 'array-contains': return Array.isArray(value) && value.includes(condition.value);
                        default: return true;
                    }
                });
            });
        }

        // الترتيب
        if (filters.orderBy) {
            docs.sort((a, b) => {
                const aVal = a[filters.orderBy.field];
                const bVal = b[filters.orderBy.field];
                const direction = filters.orderBy.direction === 'desc' ? -1 : 1;
                if (typeof aVal === 'string') {
                    return direction * aVal.localeCompare(bVal);
                }
                return direction * (aVal - bVal);
            });
        }

        // الحد
        if (filters.limit) {
            docs = docs.slice(0, filters.limit);
        }

        return docs;
    }

    async set(collection, id, data) {
        const storageData = JSON.parse(localStorage.getItem(this.getStorageKey(collection)) || '{}');
        storageData[id] = data;
        localStorage.setItem(this.getStorageKey(collection), JSON.stringify(storageData));
    }

    async update(collection, id, data) {
        const storageData = JSON.parse(localStorage.getItem(this.getStorageKey(collection)) || '{}');
        if (storageData[id]) {
            storageData[id] = { ...storageData[id], ...data };
            localStorage.setItem(this.getStorageKey(collection), JSON.stringify(storageData));
        }
    }

    async delete(collection, id) {
        const storageData = JSON.parse(localStorage.getItem(this.getStorageKey(collection)) || '{}');
        delete storageData[id];
        localStorage.setItem(this.getStorageKey(collection), JSON.stringify(storageData));
    }
}

// تصدير instance واحد
const firebaseDB = new FirebaseDB();
export default firebaseDB;
export { FirebaseDB, MockFirestore };
