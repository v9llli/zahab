// نصوص للعرض فقط، عامة حسب الفئة وما تذكر حقائق عن المكان.
const TEXT = {
  تراث: ['وجهة تراثية تعطيك صورة عن عمارة المنطقة وحكاياتها.', 'خذ وقتك في المشي، والبس حذاء مريح.'],
  طبيعة: ['متنفس طبيعي لمحبي المناظر والهواء العليل.', 'خذ معك جاكيت خفيف، الجو يتغير.'],
  'ثقافة وفنون': ['مساحة للفنون المحلية وأعمال أهل المنطقة.', 'خصص وقتاً للفرجة بدون استعجال.'],
  متحف: ['مكان يعرض مقتنيات من حياة أهل المنطقة.', 'تأكد من أوقات الزيارة قبل ما تروح.'],
  مزرعة: ['تجربة ريفية وسط الزرع.', 'البس شيئاً ما يضرك لو توسخ.'],
  مقهى: ['مكان تاخذ فيه قهوتك وترتاح من المشوار.', 'المساء غالباً أزحم، فبكّر إذا تبي الهدوء.'],
  'مطعم شعبي': ['أكل شعبي من مطبخ الجنوب.', 'اسألهم وش طبخة اليوم.'],
  سوق: ['سوق تلقى فيه منتجات محلية وهدايا للأهل.', 'خذ معك كاش احتياط.'],
  تجربة: ['تجربة محلية تتعرف فيها على المنطقة عن قرب.', 'كلّم المكان قبل الزيارة.'],
  'فعالية موسمية': ['فعالية مرتبطة بموسم عسير.', 'راجع موعد الفعالية قبل ما تخطط لها.'],
}

const TEXT_EN = {
  تراث: ['A heritage spot that shows the architecture and stories of the region.', 'Take your time walking, and wear comfortable shoes.'],
  طبيعة: ['A natural escape for lovers of views and cool air.', 'Bring a light jacket, the weather changes.'],
  'ثقافة وفنون': ['A space for local art and the work of the people of the region.', 'Leave time to look around without rushing.'],
  متحف: ['A place showing belongings from the life of local people.', 'Check the visiting hours before you go.'],
  مزرعة: ['A countryside experience among the crops.', 'Wear something you don’t mind getting dirty.'],
  مقهى: ['A place to have your coffee and rest.', 'Evenings are usually busier, so come early for quiet.'],
  'مطعم شعبي': ['Traditional food from the southern kitchen.', 'Ask them what today’s dish is.'],
  سوق: ['A market with local products and gifts for the family.', 'Carry some cash just in case.'],
  تجربة: ['A local experience to get to know the region up close.', 'Contact the place before visiting.'],
  'فعالية موسمية': ['An event tied to the Aseer season.', 'Check the event dates before planning around it.'],
}

export const demoText = (category, lang) => {
  if (lang === 'en') {
    const [description, tip] = TEXT_EN[category] ?? ['A place in the Aseer region.', 'Check the details before visiting.']
    return { description, tip }
  }
  const [description, tip] = TEXT[category] ?? ['مكان في منطقة عسير.', 'تأكد من التفاصيل قبل الزيارة.']
  return { description, tip }
}
