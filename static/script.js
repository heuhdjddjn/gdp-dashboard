// بيانات الشرائح
const slides = [
    {
        id: 1,
        type: 'title',
        title: 'الصناعة في العصر الحديث',
        subtitle: 'نظرة شاملة على القطاعات الصناعية وأهميتها الاقتصادية',
        presenter: 'برزنتيشن تفاعلي',
        date: '2025'
    },
    {
        id: 2,
        type: 'content',
        title: 'ما هي الصناعة؟',
        content: [
            'تحويل المواد الخام إلى منتجات نافعة',
            'استخدام الآلات والتكنولوجيا المتقدمة',
            'تشمل جميع العمليات الإنتاجية والتصنيعية',
            'من أهم ركائز الاقتصاد الحديث'
        ],
        icon: '🏭'
    },
    {
        id: 3,
        type: 'categories',
        title: 'أنواع الصناعات الرئيسية',
        categories: [
            {
                name: 'الصناعات الثقيلة',
                examples: ['الحديد والصلب', 'البتروكيماويات', 'الأسمنت'],
                icon: '⚙️'
            },
            {
                name: 'الصناعات الخفيفة',
                examples: ['النسيج', 'الأغذية', 'الإلكترونيات'],
                icon: '📱'
            },
            {
                name: 'الصناعات التكنولوجية',
                examples: ['البرمجيات', 'الذكاء الاصطناعي', 'التقنيات الحديثة'],
                icon: '💻'
            }
        ]
    },
    {
        id: 4,
        type: 'stats',
        title: 'أهمية الصناعة في الاقتصاد',
        stats: [
            { label: 'نسبة المساهمة في الناتج المحلي', value: '25-30%', icon: '📊' },
            { label: 'توفير فرص العمل', value: '20%', icon: '👥' },
            { label: 'زيادة الصادرات', value: '60%', icon: '📈' },
            { label: 'الاستثمار في البحث والتطوير', value: '15%', icon: '🔬' }
        ]
    },
    {
        id: 5,
        type: 'challenges',
        title: 'التحديات والفرص',
        challenges: [
            'التلوث البيئي وتأثيره على النظام البيئي',
            'ارتفاع تكاليف الطاقة والمواد الخام',
            'المنافسة العالمية الشديدة',
            'نقص العمالة المتخصصة'
        ],
        opportunities: [
            'التكنولوجيا الخضراء والطاقة المتجددة',
            'الأتمتة والذكاء الاصطناعي',
            'الاقتصاد الدائري وإعادة التدوير',
            'التوسع في الأسواق الناشئة'
        ]
    },
    {
        id: 6,
        type: 'revolution',
        title: 'الثورة الصناعية الرابعة',
        content: [
            'إنترنت الأشياء (IoT) في المصانع',
            'الذكاء الاصطناعي والتعلم الآلي',
            'الروبوتات المتقدمة والأتمتة',
            'الطباعة ثلاثية الأبعاد',
            'البيانات الضخمة والتحليلات المتقدمة'
        ],
        icon: '🤖'
    },
    {
        id: 7,
        type: 'sustainability',
        title: 'الاستدامة في الصناعة',
        pillars: [
            {
                title: 'البيئية',
                description: 'تقليل الانبعاثات والحفاظ على الموارد',
                icon: '🌱'
            },
            {
                title: 'الاقتصادية',
                description: 'الربحية المستدامة وخفض التكاليف',
                icon: '💰'
            },
            {
                title: 'الاجتماعية',
                description: 'تحسين ظروف العمل ورفاهية المجتمع',
                icon: '👥'
            }
        ]
    },
    {
        id: 8,
        type: 'future',
        title: 'مستقبل الصناعة',
        trends: [
            'المصانع الذكية والمترابطة',
            'الإنتاج المخصص والمرن',
            'الطاقة المتجددة 100%',
            'الاقتصاد الدائري',
            'العمل عن بُعد والتعاون الافتراضي'
        ],
        timeline: '2025-2030'
    },
    {
        id: 9,
        type: 'conclusion',
        title: 'الخلاصة',
        key_points: [
            'الصناعة محرك أساسي للنمو الاقتصادي',
            'التكنولوجيا تعيد تشكيل المشهد الصناعي',
            'الاستدامة ضرورة وليست خيار',
            'المستقبل للصناعات الذكية والصديقة للبيئة'
        ],
        call_to_action: 'الاستثمار في التكنولوجيا والاستدامة هو الطريق للمستقبل'
    }
];

// متغيرات التحكم في البرزنتيشن
let currentSlide = 0;
const totalSlides = slides.length;

// تهيئة البرزنتيشن
document.addEventListener('DOMContentLoaded', function() {
    renderCurrentSlide();
    updateNavigation();
    updateProgress();
    
    // إضافة مستمعي الأحداث للوحة المفاتيح
    document.addEventListener('keydown', handleKeyPress);
});

// عرض الشريحة الحالية
function renderCurrentSlide() {
    const container = document.getElementById('slideContainer');
    const slide = slides[currentSlide];
    
    container.innerHTML = generateSlideHTML(slide);
    
    // إضافة تأثير الحركة
    const slideElement = container.querySelector('.slide');
    slideElement.classList.add('active');
}

// إنتاج HTML للشريحة
function generateSlideHTML(slide) {
    let html = '';
    
    switch(slide.type) {
        case 'title':
            html = `
                <div class="slide title-slide">
                    <h1 class="main-title">${slide.title}</h1>
                    <p class="subtitle">${slide.subtitle}</p>
                    <div class="presenter-info">
                        <p>${slide.presenter} - ${slide.date}</p>
                    </div>
                </div>
            `;
            break;
            
        case 'content':
        case 'revolution':
            html = `
                <div class="slide">
                    <div class="slide-icon">${slide.icon}</div>
                    <h2>${slide.title}</h2>
                    <ul class="content-list">
                        ${slide.content.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            `;
            break;
            
        case 'categories':
            html = `
                <div class="slide">
                    <h2>${slide.title}</h2>
                    <div class="categories-grid">
                        ${slide.categories.map(category => `
                            <div class="category-card">
                                <div class="category-icon">${category.icon}</div>
                                <h3 class="category-name">${category.name}</h3>
                                <ul class="category-examples">
                                    ${category.examples.map(example => `<li>${example}</li>`).join('')}
                                </ul>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            break;
            
        case 'stats':
            html = `
                <div class="slide">
                    <h2>${slide.title}</h2>
                    <div class="stats-grid">
                        ${slide.stats.map(stat => `
                            <div class="stat-card">
                                <div class="stat-icon">${stat.icon}</div>
                                <div class="stat-value">${stat.value}</div>
                                <div class="stat-label">${stat.label}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            break;
            
        case 'challenges':
            html = `
                <div class="slide">
                    <h2>${slide.title}</h2>
                    <div class="challenges-opportunities">
                        <div class="challenges">
                            <h3 class="section-title">التحديات 🚫</h3>
                            <ul class="content-list">
                                ${slide.challenges.map(challenge => `<li>${challenge}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="opportunities">
                            <h3 class="section-title">الفرص ✅</h3>
                            <ul class="content-list">
                                ${slide.opportunities.map(opportunity => `<li>${opportunity}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'sustainability':
            html = `
                <div class="slide">
                    <h2>${slide.title}</h2>
                    <div class="sustainability-pillars">
                        ${slide.pillars.map(pillar => `
                            <div class="pillar">
                                <div class="pillar-icon">${pillar.icon}</div>
                                <h3 class="pillar-title">${pillar.title}</h3>
                                <p class="pillar-description">${pillar.description}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            break;
            
        case 'future':
            html = `
                <div class="slide">
                    <div class="slide-icon">🚀</div>
                    <h2>${slide.title}</h2>
                    <ul class="content-list">
                        ${slide.trends.map(trend => `<li>${trend}</li>`).join('')}
                    </ul>
                    <div class="timeline">الإطار الزمني: ${slide.timeline}</div>
                </div>
            `;
            break;
            
        case 'conclusion':
            html = `
                <div class="slide">
                    <div class="slide-icon">🎯</div>
                    <h2>${slide.title}</h2>
                    <ul class="content-list">
                        ${slide.key_points.map(point => `<li>${point}</li>`).join('')}
                    </ul>
                    <div class="call-to-action">
                        ${slide.call_to_action}
                    </div>
                </div>
            `;
            break;
    }
    
    return html;
}

// الانتقال للشريحة التالية
function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        renderCurrentSlide();
        updateNavigation();
        updateProgress();
    }
}

// الانتقال للشريحة السابقة
function previousSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        renderCurrentSlide();
        updateNavigation();
        updateProgress();
    }
}

// تحديث أزرار التنقل
function updateNavigation() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const slideCounter = document.getElementById('slide-counter');
    
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;
    slideCounter.textContent = `${currentSlide + 1} / ${totalSlides}`;
}

// تحديث شريط التقدم
function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progress = ((currentSlide + 1) / totalSlides) * 100;
    progressFill.style.width = `${progress}%`;
}

// التحكم بلوحة المفاتيح
function handleKeyPress(event) {
    switch(event.key) {
        case 'ArrowRight':
        case 'ArrowUp':
            event.preventDefault();
            previousSlide();
            break;
        case 'ArrowLeft':
        case 'ArrowDown':
        case ' ':
            event.preventDefault();
            nextSlide();
            break;
        case 'Home':
            event.preventDefault();
            currentSlide = 0;
            renderCurrentSlide();
            updateNavigation();
            updateProgress();
            break;
        case 'End':
            event.preventDefault();
            currentSlide = totalSlides - 1;
            renderCurrentSlide();
            updateNavigation();
            updateProgress();
            break;
        case 'F11':
            event.preventDefault();
            toggleFullscreen();
            break;
        case 'Escape':
            if (document.fullscreenElement) {
                document.exitFullscreen();
            }
            break;
    }
}

// تبديل وضع الشاشة الكاملة
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('Error attempting to enable full-screen mode:', err.message);
        });
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

// إعادة تعيين البرزنتيشن
function resetPresentation() {
    currentSlide = 0;
    renderCurrentSlide();
    updateNavigation();
    updateProgress();
}

// إضافة مؤثرات صوتية (اختيارية)
function playTransitionSound() {
    // يمكن إضافة صوت للانتقال بين الشرائح
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBz2b3O/EcSQCLYPS8teHNgh4ksryxHEkBSySz/LNeSsFJXjJ8N2OPQgUYbbl66NQDQ=');
    audio.volume = 0.1;
    audio.play().catch(e => console.log('Audio play failed:', e));
}

// تطبيق تأثيرات بصرية إضافية
function applyVisualEffects() {
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, index) => {
        slide.style.animationDelay = `${index * 0.1}s`;
    });
}

// إعدادات إضافية عند تحميل الصفحة
window.addEventListener('load', function() {
    // إخفاء مؤشر الماوس أثناء البرزنتيشن (اختياري)
    let mouseTimer;
    document.addEventListener('mousemove', function() {
        document.body.style.cursor = 'default';
        clearTimeout(mouseTimer);
        mouseTimer = setTimeout(() => {
            if (document.fullscreenElement) {
                document.body.style.cursor = 'none';
            }
        }, 3000);
    });
    
    // تحسين الأداء
    document.addEventListener('touchstart', function() {}, { passive: true });
    document.addEventListener('touchmove', function() {}, { passive: true });
});

// معالجة تغيير حجم النافذة
window.addEventListener('resize', function() {
    // إعادة تنسيق الشرائح عند تغيير حجم النافذة
    setTimeout(renderCurrentSlide, 100);
});

// إضافة دعم للإيماءات في الأجهزة المحمولة
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const difference = touchStartX - touchEndX;
    
    if (Math.abs(difference) > swipeThreshold) {
        if (difference > 0) {
            // السحب لليسار - الشريحة التالية
            nextSlide();
        } else {
            // السحب لليمين - الشريحة السابقة
            previousSlide();
        }
    }
}
