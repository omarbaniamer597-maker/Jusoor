/**
 * Jeser Platform - Smart Matching Algorithm
 * خوارزمية المطابقة الذكية بين الطلاب والمهام
 * 
 * هذه الخوارزمية تستخدم منطق بيانات حقيقي (مصفوفات، كائنات، مقارنة)
 * لحساب نسبة التطابق بين مهارات الطالب والمهارات المطلوبة للمهمة.
 */

/**
 * دالة مساعدة لتطبيع النصوص (lowercase + trim)
 * @param {string} text - النص المراد تطبيعه
 * @returns {string}
 */
function normalizeText(text) {
    if (!text) return '';
    return text.toLowerCase().trim();
}

/**
 * دالة مساعدة لتطبيع المصفوفات
 * @param {Array<string>} arr - مصفوفة النصوص
 * @returns {Array<string>}
 */
function normalizeArray(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.map(normalizeText).filter(Boolean);
}

/**
 * حساب المهارات المتطابقة وغير المتطابقة
 * @param {Array<string>} studentSkills - مهارات الطالب
 * @param {Array<string>} requiredSkills - المهارات المطلوبة
 * @returns {Object} { matched: string[], unmatched: string[] }
 */
function findMatchedAndUnmatched(studentSkills, requiredSkills) {
    const normalizedStudent = normalizeArray(studentSkills);
    const normalizedRequired = normalizeArray(requiredSkills);

    const matched = [];
    const unmatched = [];

    for (const skill of normalizedRequired) {
        if (normalizedStudent.includes(skill)) {
            matched.push(skill);
        } else {
            unmatched.push(skill);
        }
    }

    return { matched, unmatched };
}

/**
 * خوارزمية المطابقة الرئيسية
 * تحسب نسبة التطابق بناءً على:
 * 1. عدد المهارات المتطابقة من إجمالي المهارات المطلوبة
 * 2. نسبة مئوية من 0% إلى 100%
 * 3. تحديد أهلية الطالب (إذا كانت النسبة >= الحد الأدنى)
 * 
 * @param {Array<string>} studentSkills - مهارات الطالب
 * @param {Array<string>} requiredSkills - المهارات المطلوبة للمهمة
 * @param {number} minimumMatch - الحد الأدنى للتطابق (افتراضي: 70)
 * @returns {Object} نتيجة المطابقة الكاملة
 */
function calculateMatch(studentSkills, requiredSkills, minimumMatch = 70) {
    // التحقق من صحة المدخلات
    if (!Array.isArray(studentSkills) || !Array.isArray(requiredSkills)) {
        return {
            matchPercentage: 0,
            matchedSkills: [],
            unmatchedSkills: [],
            isEligible: false,
            error: 'Invalid input: skills must be arrays'
        };
    }

    // تطبيع المصفوفات
    const normalizedStudent = normalizeArray(studentSkills);
    const normalizedRequired = normalizeArray(requiredSkills);

    // حساب عدد المهارات المتطابقة وغير المتطابقة
    const { matched, unmatched } = findMatchedAndUnmatched(normalizedStudent, normalizedRequired);

    // حساب نسبة التطابق
    // المعادلة: (عدد المهارات المتطابقة / إجمالي المهارات المطلوبة) * 100
    let matchPercentage = 0;
    
    if (normalizedRequired.length > 0) {
        matchPercentage = Math.round((matched.length / normalizedRequired.length) * 100);
    }

    // حساب نسبة التغطية الإضافية
    // هذه النسبة تأخذ في الاعتبار مهارات الطالب الإضافية
    // التي لا تحتاجها المهمة لكنها مفيدة للشركة
    let coveragePercentage = 0;
    const additionalSkills = normalizedStudent.filter(
        skill => !normalizedRequired.includes(skill)
    );
    
    if (normalizedStudent.length > 0) {
        coveragePercentage = Math.round((additionalSkills.length / normalizedStudent.length) * 100);
    }

    // تحديد أهلية الطالب
    // الطالب مؤهل إذا كانت نسبة التطابق >= الحد الأدنى
    const isEligible = matchPercentage >= minimumMatch;

    // حساب درجة المطابقة النهائية (من 100)
    // تجمع بين نسبة التطابق (70%) ومعدل التغطية (30%)
    const finalScore = Math.round((matchPercentage * 0.7) + (coveragePercentage * 0.3));

    return {
        matchPercentage,           // نسبة التطابق الأساسية (0-100)
        coveragePercentage,        // نسبة التغطية الإضافية (0-100)
        finalScore,               // الدرجة النهائية (0-100)
        matchedSkills: matched,   // المهارات المتطابقة
        unmatchedSkills: unmatched, // المهارات المفقودة
        additionalSkills: additionalSkills, // مهارات إضافية
        isEligible,               // هل الطالب مؤهل
        minimumMatch,             // الحد الأدنى المستخدم
        totalRequired: normalizedRequired.length,
        totalMatched: matched.length,
        totalStudent: normalizedStudent.length
    };
}

/**
 * ترتيب المرشحين حسب نسبة المطابقة
 * @param {Array<Object>} candidates - قائمة المرشحين مع مهاراتهم
 * @param {Array<string>} requiredSkills - المهارات المطلوبة
 * @param {number} minimumMatch - الحد الأدنى للتطابق
 * @returns {Array<Object>} المرشحين مرتبين حسب الدرجة
 */
function rankCandidates(candidates, requiredSkills, minimumMatch = 70) {
    return candidates
        .map(candidate => ({
            ...candidate,
            matchResult: calculateMatch(candidate.skills || [], requiredSkills, minimumMatch)
        }))
        .filter(candidate => candidate.matchResult.isEligible)
        .sort((a, b) => b.matchResult.finalScore - a.matchResult.finalScore);
}

/**
 * اقتراح مهارات مفقودة للطالب
 * @param {Array<string>} studentSkills - مهارات الطالب
 * @param {Array<string>} requiredSkills - المهارات المطلوبة
 * @returns {Array<string>} المهارات المقترحة للتعلم
 */
function suggestMissingSkills(studentSkills, requiredSkills) {
    const { unmatched } = findMatchedAndUnmatched(studentSkills, requiredSkills);
    
    // ترتيب المهارات المفقودة حسب الأهمية في السوق
    const skillPriority = {
        'JavaScript': 1, 'React': 2, 'Python': 3, 'UI/UX': 4, 'Figma': 5,
        'Node.js': 6, 'MongoDB': 7, 'Git': 8, 'AWS': 9, 'Docker': 10
    };

    return unmatched.sort((a, b) => {
        const priorityA = skillPriority[a] || 999;
        const priorityB = skillPriority[b] || 999;
        return priorityA - priorityB;
    });
}

/**
 * حساب توافق الفريق (للمشاريع الكبيرة)
 * @param {Array<Object>} teamMembers - أعضاء الفريق
 * @param {Array<string>} requiredSkills - المهارات المطلوبة
 * @returns {Object} تحليل توافق الفريق
 */
function calculateTeamCompatibility(teamMembers, requiredSkills) {
    const allTeamSkills = [];
    teamMembers.forEach(member => {
        if (Array.isArray(member.skills)) {
            allTeamSkills.push(...member.skills);
        }
    });

    const uniqueTeamSkills = [...new Set(allTeamSkills.map(normalizeText))];
    const matchResult = calculateMatch(uniqueTeamSkills, requiredSkills, 50);

    // تحليل الفجوات في الفريق
    const skillCoverage = {};
    requiredSkills.forEach(skill => {
        const normalizedSkill = normalizeText(skill);
        skillCoverage[skill] = teamMembers.filter(member => {
            if (!Array.isArray(member.skills)) return false;
            return member.skills.some(s => normalizeText(s) === normalizedSkill);
        }).length;
    });

    return {
        ...matchResult,
        skillCoverage,
        teamSize: teamMembers.length,
        skillsPerMember: (uniqueTeamSkills.length / teamMembers.length).toFixed(1),
        recommendation: matchResult.isEligible 
            ? 'الفريق مؤهل للمشروع' 
            : 'يوصى بإضافة مهارات إضافية'
    };
}

// تصدير الدوال
export {
    calculateMatch,
    findMatchedAndUnmatched,
    rankCandidates,
    suggestMissingSkills,
    calculateTeamCompatibility,
    normalizeText,
    normalizeArray
};

// تصدير default
export default calculateMatch;
