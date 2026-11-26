// All customer data in this mockup is fictional.

export const SCREENS = [
  { id: 1, label: 'Invitation', title: 'Personalized invitation', blurb: 'A personalized invitation appears inside the existing Triangle Rewards home screen.' },
  { id: 2, label: 'Enrollment', title: 'Program enrollment', blurb: 'Three simple steps, the eligible bills and the five reward tiers — on one screen.' },
  { id: 3, label: 'Progress', title: 'Payment progress dashboard', blurb: 'Verified recurring bills and a clear three-month qualification timeline.' },
  { id: 4, label: 'Reward', title: 'Reward unlocked', blurb: 'The customer unlocks an annual voucher and chooses a Canadian Tire, Sport Chek or Mark’s reward.' },
  { id: 5, label: 'Redeem', title: 'In-store voucher redemption', blurb: 'A digital voucher drives an in-store visit, with complementary products at the point of redemption.' },
];

export const CUSTOMER = { first: 'Jordan', card: '4821' };

export const TIERS = [
  { range: '$100–199', voucher: 5 },
  { range: '$200–299', voucher: 15 },
  { range: '$300–399', voucher: 25 },
  { range: '$400–499', voucher: 35 },
  { range: '$500+', voucher: 45 },
];

export const BILL_CATEGORIES = [
  { icon: 'phone', label: 'Mobile phone' },
  { icon: 'wifi', label: 'Internet' },
  { icon: 'stream', label: 'Streaming' },
  { icon: 'shield', label: 'Insurance' },
  { icon: 'receipt', label: 'Other eligible' },
];

export const MONTHS = ['Sep', 'Oct', 'Nov'];

export const WEEKLY_OFFERS = [
  { banner: 'ct', tag: 'Canadian Tire', title: 'Bonus 5× CT Money on motor oil', ends: 'Ends Sunday', art: 'tire' },
  { banner: 'sc', tag: 'Sport Chek', title: '3× CT Money on kids’ footwear', ends: 'Ends Sunday', art: 'ball' },
  { banner: 'mk', tag: 'Mark’s', title: '4× CT Money on fleece & outerwear', ends: 'Ends Sunday', art: 'jacket' },
];

export const REWARDS = {
  ct: {
    id: 'ct',
    banner: 'Canadian Tire',
    title: '$15 toward a tire rotation',
    short: 'a tire rotation',
    bullets: ['Automotive service', 'Redeem in-store', 'Participating locations'],
    art: 'tire',
    code: 'FP-CT-4821-QK39',
    recsLead: 'Handy picks for your tire rotation visit',
    recs: [
      { art: 'washer', name: 'Windshield washer fluid', detail: '-40° · 3.78 L', price: '$4.99' },
      { art: 'wiper', name: 'Windshield wiper blades', detail: 'All-season · 22 in', price: '$24.99' },
    ],
  },
  sc: {
    id: 'sc',
    banner: 'Sport Chek',
    title: '$15 toward sporting equipment',
    short: 'sporting equipment',
    bullets: ['Get ready for your family’s next activity', 'Redeem in-store'],
    art: 'ball',
    code: 'FP-SC-4821-7M2D',
    recsLead: 'Picks for your family’s next activity',
    recs: [
      { art: 'bottle', name: 'Insulated water bottle', detail: 'Stainless · 710 ml', price: '$19.99' },
      { art: 'ball', name: 'Youth soccer ball', detail: 'Size 4 · Training', price: '$17.99' },
    ],
  },
  mk: {
    id: 'mk',
    banner: 'Mark’s',
    title: '$15 toward your next purchase',
    short: 'your next purchase',
    bullets: ['Everyday family essentials', 'Redeem in-store'],
    art: 'jacket',
    code: 'FP-MK-4821-X8RT',
    recsLead: 'Everyday essentials to round out your visit',
    recs: [
      { art: 'socks', name: 'Everyday crew socks', detail: '6-pack · Cotton blend', price: '$19.99' },
      { art: 'gloves', name: 'Fleece-lined gloves', detail: 'Adult · Touchscreen', price: '$24.99' },
    ],
  },
};
