import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const KEY = 'zahab-lang'

// القيم الداخلية (المواسم والفئات والمناطق) تبقى عربية، ونترجمها وقت العرض فقط.
const EN = {
  صيف: 'Summer', خريف: 'Autumn', شتاء: 'Winter', ربيع: 'Spring',
  تراثية: 'Heritage', عصرية: 'Modern', مختلطة: 'Mixed',
  اقتصادية: 'Budget', متوسطة: 'Mid-range', مريحة: 'Comfort',
  صباح: 'Morning', ظهر: 'Noon', مساء: 'Evening',
  تراث: 'Heritage', طبيعة: 'Nature', 'ثقافة وفنون': 'Arts & Culture', متحف: 'Museum', مزرعة: 'Farm',
  مقهى: 'Café', 'مطعم شعبي': 'Local food', سوق: 'Market', تجربة: 'Experience', 'فعالية موسمية': 'Seasonal event',
  أبها: 'Abha', طبب: 'Tabab', 'رجال ألمع': 'Rijal Almaa', السودة: 'Soudah', 'خميس مشيط': 'Khamis Mushait', محايل: 'Muhayil', النماص: 'Al Namas',
}

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(KEY) === 'en' ? 'en' : 'ar'
    } catch {
      return 'ar'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl'
    document.title = lang === 'en' ? 'Zahab — Aseer all year' : 'زهاب — عسير طوال السنة'
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      // التخزين مقفل: تبقى اللغة لهذي الزيارة فقط.
    }
  }, [lang])

  const value = useMemo(() => ({
    lang,
    setLang,
    tr: (ar, en) => (lang === 'en' ? en : ar),
    label: (v) => (lang === 'en' ? EN[v] ?? v : v),
  }), [lang])

  return <LangContext value={value}>{children}</LangContext>
}

export const useLang = () => useContext(LangContext)
