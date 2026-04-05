// وظيفة زر العودة للأعلى
function setupBackToTop() {
    const backBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backBtn.style.display = 'flex';
        } else {
            backBtn.style.display = 'none';
        }
    });
    backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// وظيفة تحميل الصور
function setupDownloadButtons() {
    document.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const imgSrc = btn.getAttribute('data-src');
            if (imgSrc) {
                fetch(imgSrc)
                    .then(response => response.blob())
                    .then(blob => {
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = imgSrc.split('/').pop();
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                    })
                    .catch(() => {
                        // Fallback: فتح الصورة في تبويب جديد
                        window.open(imgSrc, '_blank');
                    });
            }
        });
    });
}

// وظيفة قائمة منسدلة للتنقل بين الصور
function setupImageSelect(galleryId, selectId) {
    const select = document.getElementById(selectId);
    const gallery = document.getElementById(galleryId);
    if (!select || !gallery) return;
    select.addEventListener('change', () => {
        const index = parseInt(select.value, 10);
        const targetItem = gallery.querySelector(`.gallery-item[data-img-index="${index}"]`);
        if (targetItem) {
            targetItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetItem.classList.add('highlight');
            setTimeout(() => targetItem.classList.remove('highlight'), 1000);
        }
    });
}

// إضافة تأثير تمييز عند التنقل
const style = document.createElement('style');
style.textContent = `
    .gallery-item.highlight {
        box-shadow: 0 0 0 3px var(--primary);
        transition: box-shadow 0.2s;
    }
`;
document.head.appendChild(style);

// تحديث الصفحة عند التحميل لإعداد الميزات الجديدة
document.addEventListener('DOMContentLoaded', () => {
    // ... (الكود الموجود)
    setupBackToTop();
    setupDownloadButtons();
    
    // إعداد قوائم التنقل للصور لكل صفحة (يمكن إضافة المزيد حسب الصفحات)
    setupImageSelect('jerash-gallery', 'image-select');
    setupImageSelect('madaba-gallery', 'madaba-image-select');
    // يمكن إضافة باقي المعارض بنفس الطريقة
});