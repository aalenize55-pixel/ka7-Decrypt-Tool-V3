// ===============================================
// 1. الخرائط السرية (كما هي من قبل)
// ===============================================
const arabicCipherMap = {
    'ا': 'خ', 'ب': 'س', 'ت': 'ك', 'ث': 'و', 'ج': 'ب', 'ح': 'ش', 'خ': 'ه', 'د': 'ط', 'ذ': 'ي', 'ر': 'م', 
    'ز': 'ض', 'س': 'ن', 'ش': 'ف', 'ص': 'ت', 'ض': 'ق', 'ط': 'ص', 'ظ': 'ث', 'ع': 'غ', 'غ': 'ع', 'ف': 'ز',
    'ق': 'ح', 'ك': 'ج', 'ل': 'ر', 'م': 'ذ', 'ن': 'د', 'ه': 'ز', 'و': 'ظ', 'ي': 'ل',
    'أ': 'أ', 'إ': 'ة', 'آ': 'إ', 'ى': 'ى', 'ئ': 'ؤ', 'ؤ': 'ئ', 'ء': 'آ', 'ة': 'ح', 
    ' ': ' ', '،': '؛', '؛': '،', '.': '؟', '?': '.', '0': '٩', '1': '٨', '2': '٧', '3': '٦', '4': '٥', 
    '5': '٤', '6': '٣', '7': '٢', '8': '١', '9': '٠'
};
const reverseArabicMap = {};
for (const [key, value] of Object.entries(arabicCipherMap)) {
    reverseArabicMap[value] = key;
}

const englishCipherMap = {
    'a': 'z', 'b': 'q', 'c': 'x', 'd': 's', 'e': 'a', 'f': 'c', 'g': 'v', 'h': 'b', 'i': 'n', 'j': 'm',
    'k': 'l', 'l': 'k', 'm': 'j', 'n': 'h', 'o': 'g', 'p': 'f', 'q': 'd', 'r': 'e', 's': 'w', 't': 'r',
    'u': 't', 'v': 'y', 'w': 'u', 'x': 'i', 'y': 'o', 'z': 'p',
    'A': 'Z', 'B': 'Q', 'C': 'X', 'D': 'S', 'E': 'A', 'F': 'C', 'G': 'V', 'H': 'B', 'I': 'N', 'J': 'M',
    'K': 'L', 'L': 'K', 'M': 'J', 'N': 'H', 'O': 'G', 'P': 'F', 'Q': 'D', 'R': 'E', 'S': 'W', 'T': 'R',
    'U': 'T', 'V': 'Y', 'W': 'U', 'X': 'I', 'Y': 'O', 'Z': 'P',
    '0': '9', '1': '8', '2': '7', '3': '6', '4': '5', '5': '4', '6': '3', '7': '2', '8': '1', '9': '0',
    ' ': ' ', '.': ',', ',': '.', ';': ':', ':': ';', '!': '@', '@': '!', '#': '$', '$': '#', '%': '^', '^': '%'
};
const reverseEnglishMap = {};
for (const [key, value] of Object.entries(englishCipherMap)) {
    reverseEnglishMap[value] = key;
}

// ----------------------------------------------------
// دالة مساعدة لتطبيق الخريطة
// ----------------------------------------------------
function applyCipher(input, map) {
    let output = '';
    for (let i = 0; i < input.length; i++) {
        const char = input[i];
        output += map[char] || char; 
    }
    return output;
}

// ----------------------------------------------------
// الدالة الموحدة: تنفذ عملية ثابتة بناءً على ضغطة الزر
// ----------------------------------------------------
function convertText(language, operation) {
    let inputId, outputId, map;

    // 1. تحديد المعرفات (IDs)
    if (language === 'english') {
        inputId = 'englishInput';
        outputId = 'englishOutput';
    } else { // arabic
        inputId = 'arabicInput';
        outputId = 'arabicOutput';
    }

    // 2. تحديد الخريطة بناءً على العملية المطلوبة
    if (operation === 'encrypt') {
        map = (language === 'english') ? englishCipherMap : arabicCipherMap;
    } else { // decrypt
        map = (language === 'english') ? reverseEnglishMap : reverseArabicMap;
    }

    // 3. التنفيذ
    const input = document.getElementById(inputId).value;
    const output = applyCipher(input, map);
    
    document.getElementById(outputId).value = output;
}