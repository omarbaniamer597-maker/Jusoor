/**
 * Jeser Platform - UI Utilities
 * أدوات واجهة المستخدم: رسائل، تنبيهات، تحميل، إلخ
 */

/**
 * عرض رسالة تنبيه
 * @param {string} message - نص الرسالة
 * @param {string} type - النوع: success, error, warning, info
 * @param {number} duration - مدة العرض بالمللي ثانية
 */
function showToast(message, type = 'info', duration = 3000) {
    // إزالة أي رسالة موجودة
    const existingToast = document.querySelector('.jeser-toast');
    if (existingToast) existingToast.remove();

    // إنشاء العنصر
    const toast = document.createElement('div');
    toast.className = `jeser-toast jeser-toast-${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${getToastIcon(type)}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;

    // إضافة الأنماط
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 20px;
        border-radius: 12px;
        font-family: 'IBM Plex Sans Arabic', sans-serif;
        font-size: 14px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
    `;

    // ألوان حسب النوع
    const colors = {
        success: { bg: '#10B981', text: '#fff' },
        error: { bg: '#EF4444', text: '#fff' },
        warning: { bg: '#F59E0B', text: '#000' },
        info: { bg: '#6366F1', text: '#fff' }
    };

    toast.style.backgroundColor = colors[type]?.bg || colors.info.bg;
    toast.style.color = colors[type]?.text || colors.info.text;

    // إضافة CSS للرسوم المتحركة
    if (!document.querySelector('#jeser-toast-styles')) {
        const style = document.createElement('style');
        style.id = 'jeser-toast-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            .toast-close {
                background: none;
                border: none;
                color: inherit;
                font-size: 20px;
                cursor: pointer;
                opacity: 0.7;
                padding: 0;
                margin-right: auto;
            }
            .toast-close:hover { opacity: 1; }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(toast);

    // الإزالة التلقائية
    if (duration > 0) {
        setTimeout(() => toast.remove(), duration);
    }
}

/**
 * الحصول على أيقونة الرسالة
 */
function getToastIcon(type) {
    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };
    return icons[type] || icons.info;
}

/**
 * عرض/إخفاء التحميل
 * @param {boolean} show
 * @param {string} message
 */
function showLoading(show = true, message = 'جاري التحميل...') {
    let loader = document.querySelector('.jeser-loader');
    
    if (!show) {
        if (loader) loader.remove();
        return;
    }

    if (!loader) {
        loader = document.createElement('div');
        loader.className = 'jeser-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-spinner"></div>
                <p class="loader-message">${message}</p>
            </div>
        `;
        
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(15, 23, 42, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        `;
        
        const contentStyle = `
            .loader-content { text-align: center; }
            .loader-spinner {
                width: 50px;
                height: 50px;
                border: 4px solid rgba(99, 102, 241, 0.3);
                border-top-color: #6366F1;
                border-radius: 50%;
                animation: spin 1s linear infinite;
                margin: 0 auto 20px;
            }
            .loader-message {
                color: #F8FAFC;
                font-family: 'IBM Plex Sans Arabic', sans-serif;
                font-size: 16px;
            }
            @keyframes spin {
                to { transform: rotate(360deg); }
            }
        `;
        
        if (!document.querySelector('#jeser-loader-styles')) {
            const style = document.createElement('style');
            style.id = 'jeser-loader-styles';
            style.textContent = contentStyle;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(loader);
    }
}

/**
 * إنشاء Modal
 * @param {Object} options
 * @returns {HTMLElement}
 */
function createModal(options = {}) {
    const {
        title = '',
        content = '',
        buttons = [],
        size = 'medium', // small, medium, large
        onClose = null
    } = options;

    const modal = document.createElement('div');
    modal.className = 'jeser-modal-overlay';
    
    const sizes = {
        small: '400px',
        medium: '500px',
        large: '700px'
    };

    modal.innerHTML = `
        <div class="jeser-modal" style="max-width: ${sizes[size]}">
            ${title ? `<div class="modal-header"><h3>${title}</h3><button class="modal-close">×</button></div>` : ''}
            <div class="modal-body">${content}</div>
            ${buttons.length ? `<div class="modal-footer"></div>` : ''}
        </div>
    `;

    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.2s ease-out;
    `;

    // إضافة أزرار
    const footer = modal.querySelector('.modal-footer');
    buttons.forEach(btn => {
        const button = document.createElement('button');
        button.className = `btn btn-${btn.type || 'secondary'}`;
        button.textContent = btn.text;
        button.onclick = () => {
            if (btn.onClick) btn.onClick();
            if (btn.closeOnClick !== false) closeModal(modal);
        };
        footer.appendChild(button);
    });

    // أحداث الإغلاق
    modal.querySelector('.modal-close')?.addEventListener('click', () => closeModal(modal));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal);
    });

    // إضافة CSS
    addModalStyles();

    document.body.appendChild(modal);
    return modal;
}

/**
 * إغلاق Modal
 */
function closeModal(modal) {
    modal.style.animation = 'fadeOut 0.2s ease-out forwards';
    setTimeout(() => modal.remove(), 200);
}

/**
 * إضافة أنماط Modal
 */
function addModalStyles() {
    if (document.querySelector('#jeser-modal-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'jeser-modal-styles';
    style.textContent = `
        .jeser-modal {
            background: #1E293B;
            border-radius: 16px;
            width: 90%;
            max-height: 90vh;
            overflow: hidden;
            animation: scaleIn 0.2s ease-out;
        }
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 24px;
            border-bottom: 1px solid #334155;
        }
        .modal-header h3 {
            margin: 0;
            color: #F8FAFC;
            font-family: 'IBM Plex Sans Arabic', sans-serif;
        }
        .modal-close {
            background: none;
            border: none;
            color: #94A3B8;
            font-size: 24px;
            cursor: pointer;
        }
        .modal-body {
            padding: 24px;
            color: #F8FAFC;
            font-family: 'IBM Plex Sans Arabic', sans-serif;
            overflow-y: auto;
            max-height: 60vh;
        }
        .modal-footer {
            display: flex;
            gap: 12px;
            justify-content: flex-end;
            padding: 20px 24px;
            border-top: 1px solid #334155;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }
        @keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
    `;
    document.head.appendChild(style);
}

/**
 * تنسيق التاريخ
 * @param {string} dateString
 * @param {string} lang
 * @returns {string}
 */
function formatDate(dateString, lang = 'ar') {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', options);
}

/**
 * تنسيق التاريخ النسبي
 * @param {string} dateString
 * @returns {string}
 */
function timeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    const intervals = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60
    };

    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
        const interval = Math.floor(seconds / secondsInUnit);
        if (interval >= 1) {
            return `منذ ${interval} ${unit === 'month' ? 'شهر' : unit === 'week' ? 'أسبوع' : unit === 'day' ? 'يوم' : unit === 'hour' ? 'ساعة' : 'دقيقة'}`;
        }
    }
    return 'الآن';
}

/**
 * تنسيق المبلغ المالي
 * @param {number} amount
 * @param {string} currency
 * @param {string} lang
 * @returns {string}
 */
function formatCurrency(amount, currency = 'USD', lang = 'ar') {
    const formatter = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: 0
    });
    return formatter.format(amount);
}

/**
 * اقتطاع النص
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
function truncateText(text, maxLength = 100) {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

/**
 * نسخ النص إلى الحافظة
 * @param {string} text
 */
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showToast('تم النسخ', 'success');
    } catch (err) {
        showToast('فشل النسخ', 'error');
    }
}

/**
 * إنشاء progress bar
 * @param {number} percentage
 * @param {string} color
 * @returns {HTMLElement}
 */
function createProgressBar(percentage, color = '#6366F1') {
    const container = document.createElement('div');
    container.className = 'progress-bar-container';
    container.style.cssText = `
        width: 100%;
        height: 8px;
        background: #334155;
        border-radius: 4px;
        overflow: hidden;
    `;
    
    const fill = document.createElement('div');
    fill.className = 'progress-bar-fill';
    fill.style.cssText = `
        width: ${Math.min(100, Math.max(0, percentage))}%;
        height: 100%;
        background: ${color};
        border-radius: 4px;
        transition: width 0.5s ease-out;
    `;
    
    container.appendChild(fill);
    return container;
}

/**
 * تصدير الدوال
 */
export {
    showToast,
    showLoading,
    createModal,
    closeModal,
    formatDate,
    timeAgo,
    formatCurrency,
    truncateText,
    copyToClipboard,
    createProgressBar
};

export default {
    showToast,
    showLoading,
    createModal,
    closeModal,
    formatDate,
    timeAgo,
    formatCurrency,
    truncateText,
    copyToClipboard,
    createProgressBar
};
