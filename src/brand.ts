/**
 * Working brand constants — swap name/tagline here when the name locks.
 * Current working name: Substrat (compound / building-block direction).
 */
export const BRAND = {
  name: 'Substrat',
  /** Short product line under the brand */
  productLine: 'Performance Biochemistry',
  /** Meta / document title */
  documentTitle: 'Substrat — Performance Biochemistry',
  /** Pricing signal for waitlist copy */
  priceRange: '$65–80 / month',
} as const

export const FORMULA = [
  {
    ingredient: 'Glycine',
    dose: '3 g',
    mechanism: 'Collagen precursor, mTOR modulation',
    synergy: 'Stacks with BPC-157, GHK-Cu',
  },
  {
    ingredient: 'L-Citrulline',
    dose: '3 g',
    mechanism: 'Nitric oxide, vasodilation',
    synergy: 'Delivery support for TB-500',
  },
  {
    ingredient: 'Creatine monohydrate',
    dose: '3 g',
    mechanism: 'ATP resynthesis, cellular hydration',
    synergy: 'Complements IGF-1 / growth peptides',
  },
  {
    ingredient: 'Magnesium glycinate',
    dose: '300 mg',
    mechanism: 'Sleep, insulin sensitivity, cortisol',
    synergy: 'Supports GH pulsatility',
  },
  {
    ingredient: 'Zinc bisglycinate',
    dose: '15 mg',
    mechanism: 'Immune, wound healing baseline',
    synergy: 'Pairs with PT-141, BPC-157',
  },
  {
    ingredient: 'Taurine',
    dose: '1 g',
    mechanism: 'Mitochondrial function, hydration',
    synergy: 'Offsets stimulant load',
  },
  {
    ingredient: 'Vitamin D3 + K2',
    dose: '2000 IU / 90 mcg',
    mechanism: 'Hormone regulation, cardiovascular',
    synergy: 'Baseline most protocols miss',
  },
  {
    ingredient: 'Ashwagandha KSM-66',
    dose: '600 mg',
    mechanism: 'Cortisol, recovery, LH support',
    synergy: 'Complements CJC / Ipamorelin',
  },
] as const

export const WAITLIST_STORAGE_KEY = 'substrat-waitlist-emails'
