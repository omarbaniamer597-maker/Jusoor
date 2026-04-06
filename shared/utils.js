/**
 * Jeser Platform - Utility Functions
 * دوال مساعدة عامة
 */

/**
 * توليد معرف فريد
 * @returns {string}
 */
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

/**
 * توليد كود تحقق للشهادات
 * @returns {string}
 */
function generateVerificationCode() {
    const year = new Date().getFullYear();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `JESER-${year}-${random}`;
}

/**
 * التحقق من صحة URL
 * @param {string} url
 * @returns {boolean}
 */
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

/**
 * إزالة HTML tags من النص
 * @param {string} html
 * @returns {string}
 */
function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
}

/**
 * debounce function
 * @param {Function} func
 * @param {number} wait
 * @returns {Function}
 */
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * throttle function
 * @param {Function} func
 * @param {number} limit
 * @returns {Function}
 */
function throttle(func, limit = 300) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * deep clone object
 * @param {Object} obj
 * @returns {Object}
 */
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

/**
 * تحويل الكائن إلى FormData
 * @param {Object} obj
 * @returns {FormData}
 */
function objectToFormData(obj) {
    const formData = new FormData();
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            formData.append(key, obj[key]);
        }
    }
    return formData;
}

/**
 * استخراج الأخطاء من Promise
 * @param {Promise} promise
 * @returns {Promise<[error, data]>}
 */
async function to(promise) {
    try {
        const data = await promise;
        return [null, data];
    } catch (error) {
        return [error, null];
    }
}

/**
 * التحقق من الاتصال بالإنترنت
 * @returns {Promise<boolean>}
 */
async function checkOnlineStatus() {
    if (!navigator.onLine) return false;
    
    try {
        const response = await fetch('https://httpbin.org/get', { 
            method: 'HEAD',
            mode: 'no-cors',
            cache: 'no-store'
        });
        return true;
    } catch {
        return false;
    }
}

/**
 * الحصول على لغة المتصفح
 * @returns {string}
 */
function getBrowserLanguage() {
    const lang = navigator.language || navigator.userLanguage;
    return lang.startsWith('ar') ? 'ar' : 'en';
}

/**
 * تحويل الكائن إلى query string
 * @param {Object} params
 * @returns {string}
 */
function toQueryString(params) {
    return Object.entries(params)
        .filter(([_, v]) => v != null)
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
        .join('&');
}

/**
 * تحليل query string إلى كائن
 * @param {string} queryString
 * @returns {Object}
 */
function parseQueryString(queryString) {
    const params = new URLSearchParams(queryString);
    const result = {};
    for (const [key, value] of params) {
        result[key] = value;
    }
    return result;
}

/**
 * الحصول على إعدادات التمرير (scroll)
 * @returns {Object}
 */
function getScrollPosition() {
    return {
        x: window.pageXOffset || document.documentElement.scrollLeft,
        y: window.pageYOffset || document.documentElement.scrollTop
    };
}

/**
 * التمرير السلس إلى عنصر
 * @param {string} elementId
 * @param {number} offset
 */
function scrollToElement(elementId, offset = 80) {
    const element = document.getElementById(elementId);
    if (element) {
        const position = element.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: position, behavior: 'smooth' });
    }
}

/**
 * تنسيق حجم الملف
 * @param {number} bytes
 * @returns {string}
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * التحقق من نوع الملف
 * @param {File} file
 * @param {string[]} allowedTypes
 * @returns {boolean}
 */
function isValidFileType(file, allowedTypes = []) {
    if (allowedTypes.length === 0) return true;
    return allowedTypes.some(type => {
        if (type.endsWith('/*')) {
            return file.type.startsWith(type.replace('/*', ''));
        }
        return file.type === type;
    });
}

/**
 * الحصول على الأيقونة حسب نوع الملف
 * @param {string} mimeType
 * @returns {string}
 */
function getFileIcon(mimeType) {
    const icons = {
        'image/': '🖼️',
        'video/': '🎬',
        'audio/': '🎵',
        'application/pdf': '📄',
        'application/zip': '📦',
        'application/json': '📋',
        'text/': '📝'
    };

    for (const [type, icon] of Object.entries(icons)) {
        if (mimeType.startsWith(type) || mimeType === type) {
            return icon;
        }
    }
    return '📎';
}

/**
 * إضافة days إلى تاريخ
 * @param {Date} date
 * @param {number} days
 * @returns {Date}
 */
function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

/**
 * حساب الفرق بين تاريخين بالأيام
 * @param {Date} date1
 * @param {Date} date2
 * @returns {number}
 */
function daysBetween(date1, date2) {
    const oneDay = 24 * 60 * 60 * 1000;
    return Math.round(Math.abs((date1 - date2) / oneDay));
}

// تصدير الدوال
export {
    generateUUID,
    generateVerificationCode,
    isValidUrl,
    stripHtml,
    debounce,
    throttle,
    deepClone,
    objectToFormData,
    to,
    checkOnlineStatus,
    getBrowserLanguage,
    toQueryString,
    parseQueryString,
    getScrollPosition,
    scrollToElement,
    formatFileSize,
    isValidFileType,
    getFileIcon,
    addDays,
    daysBetween
};

export default {
    generateUUID,
    generateVerificationCode,
    isValidUrl,
    stripHtml,
    debounce,
    throttle,
    deepClone,
    objectToFormData,
    to,
    checkOnlineStatus,
    getBrowserLanguage,
    toQueryString,
    parseQueryString,
    getScrollPosition,
    scrollToElement,
    formatFileSize,
    isValidFileType,
    getFileIcon,
    addDays,
    daysBetween
};
