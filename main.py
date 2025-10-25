"""
برزنتيشن احترافي عن الصناعة
Professional Industry Presentation Generator
"""

from flask import Flask, render_template
import json

app = Flask(__name__)

class IndustryPresentation:
    def __init__(self):
        self.slides = []
        self.create_slides()
    
    def create_slides(self):
        """إنشاء شرائح البرزنتيشن"""
        
        # الشريحة الأولى - العنوان
        self.slides.append({
            'id': 1,
            'type': 'title',
            'title': 'الصناعة في العصر الحديث',
            'subtitle': 'نظرة شاملة على القطاعات الصناعية وأهميتها الاقتصادية',
            'presenter': 'برزنتيشن تفاعلي',
            'date': '2025'
        })
        
        # الشريحة الثانية - مقدمة
        self.slides.append({
            'id': 2,
            'type': 'content',
            'title': 'ما هي الصناعة؟',
            'content': [
                'تحويل المواد الخام إلى منتجات نافعة',
                'استخدام الآلات والتكنولوجيا المتقدمة',
                'تشمل جميع العمليات الإنتاجية والتصنيعية',
                'من أهم ركائز الاقتصاد الحديث'
            ],
            'icon': '🏭'
        })
        
        # الشريحة الثالثة - أنواع الصناعات
        self.slides.append({
            'id': 3,
            'type': 'categories',
            'title': 'أنواع الصناعات الرئيسية',
            'categories': [
                {
                    'name': 'الصناعات الثقيلة',
                    'examples': ['الحديد والصلب', 'البتروكيماويات', 'الأسمنت'],
                    'icon': '⚙️'
                },
                {
                    'name': 'الصناعات الخفيفة',
                    'examples': ['النسيج', 'الأغذية', 'الإلكترونيات'],
                    'icon': '📱'
                },
                {
                    'name': 'الصناعات التكنولوجية',
                    'examples': ['البرمجيات', 'الذكي الاصطناعي', 'التقنيات الحديثة'],
                    'icon': '💻'
                }
            ]
        })
        
        # الشريحة الرابعة - الأهمية الاقتصادية
        self.slides.append({
            'id': 4,
            'type': 'stats',
            'title': 'أهمية الصناعة في الاقتصاد',
            'stats': [
                {'label': 'نسبة المساهمة في الناتج المحلي', 'value': '25-30%', 'icon': '📊'},
                {'label': 'توفير فرص العمل', 'value': '20%', 'icon': '👥'},
                {'label': 'زيادة الصادرات', 'value': '60%', 'icon': '📈'},
                {'label': 'الاستثمار في البحث والتطوير', 'value': '15%', 'icon': '🔬'}
            ]
        })
        
        # الشريحة الخامسة - التحديات
        self.slides.append({
            'id': 5,
            'type': 'challenges',
            'title': 'التحديات والفرص',
            'challenges': [
                'التلوث البيئي وتأثيره على النظام البيئي',
                'ارتفاع تكاليف الطاقة والمواد الخام',
                'المنافسة العالمية الشديدة',
                'نقص العمالة المتخصصة'
            ],
            'opportunities': [
                'التكنولوجيا الخضراء والطاقة المتجددة',
                'الأتمتة والذكاء الاصطناعي',
                'الاقتصاد الدائري وإعادة التدوير',
                'التوسع في الأسواق الناشئة'
            ]
        })
        
        # الشريحة السادسة - الثورة الصناعية الرابعة
        self.slides.append({
            'id': 6,
            'type': 'revolution',
            'title': 'الثورة الصناعية الرابعة',
            'content': [
                'إنترنت الأشياء (IoT) في المصانع',
                'الذكاء الاصطناعي والتعلم الآلي',
                'الروبوتات المتقدمة والأتمتة',
                'الطباعة ثلاثية الأبعاد',
                'البيانات الضخمة والتحليلات المتقدمة'
            ],
            'icon': '🤖'
        })
        
        # الشريحة السابعة - الاستدامة
        self.slides.append({
            'id': 7,
            'type': 'sustainability',
            'title': 'الاستدامة في الصناعة',
            'pillars': [
                {
                    'title': 'البيئية',
                    'description': 'تقليل الانبعاثات والحفاظ على الموارد',
                    'icon': '🌱'
                },
                {
                    'title': 'الاقتصادية',
                    'description': 'الربحية المستدامة وخفض التكاليف',
                    'icon': '💰'
                },
                {
                    'title': 'الاجتماعية',
                    'description': 'تحسين ظروف العمل ورفاهية المجتمع',
                    'icon': '👥'
                }
            ]
        })
        
        # الشريحة الثامنة - المستقبل
        self.slides.append({
            'id': 8,
            'type': 'future',
            'title': 'مستقبل الصناعة',
            'trends': [
                'المصانع الذكية والمترابطة',
                'الإنتاج المخصص والمرن',
                'الطاقة المتجددة 100%',
                'الاقتصاد الدائري',
                'العمل عن بُعد والتعاون الافتراضي'
            ],
            'timeline': '2025-2030'
        })
        
        # الشريحة التاسعة - الخلاصة
        self.slides.append({
            'id': 9,
            'type': 'conclusion',
            'title': 'الخلاصة',
            'key_points': [
                'الصناعة محرك أساسي للنمو الاقتصادي',
                'التكنولوجيا تعيد تشكيل المشهد الصناعي',
                'الاستدامة ضرورة وليست خيار',
                'المستقبل للصناعات الذكية والصديقة للبيئة'
            ],
            'call_to_action': 'الاستثمار في التكنولوجيا والاستدامة هو الطريق للمستقبل'
        })

    def get_slides(self):
        return self.slides

    def get_slide_by_id(self, slide_id):
        for slide in self.slides:
            if slide['id'] == slide_id:
                return slide
        return None

# إنشاء البرزنتيشن
presentation = IndustryPresentation()

@app.route('/')
def home():
    return render_template('index.html', 
                         slides=presentation.get_slides(),
                         total_slides=len(presentation.get_slides()))

@app.route('/slide/<int:slide_id>')
def get_slide(slide_id):
    slide = presentation.get_slide_by_id(slide_id)
    if slide:
        return json.dumps(slide, ensure_ascii=False)
    return json.dumps({}, ensure_ascii=False)

if __name__ == '__main__':
    print("تم إنشاء البرزنتيشن بنجاح!")
    print("يمكنك فتح ملف templates/index.html في المتصفح لعرض البرزنتيشن")
    
    # إنشاء ملف HTML مستقل
    with open('industry_presentation.html', 'w', encoding='utf-8') as f:
        # سيتم إنشاء هذا الملف في الخطوة التالية
        pass
