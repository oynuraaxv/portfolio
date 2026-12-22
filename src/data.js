// Saytdagi barcha matnlar shu faylda.

export const profile = {
  name: 'Yangiboyeva Oynura',
  firstName: 'Oynura',
  role: 'veb-dizayner',
  motto: 'Zamonaviy, chiroyli va foydalanuvchilar uchun qulay veb-sayt dizaynlarini yarataman.',
  // Rasm qo‘shish: faylni public/ ichiga qo‘ying va shu yerga '/photo.jpg' deb yozing.
  photo: '',
}

export const nav = [
  { id: 'sinov', label: 'CSS sinovi' },
  { id: 'haqimda', label: 'Men haqimda' },
  { id: 'texnologiya', label: 'Texnologiyalar' },
  { id: 'loyiha', label: 'Loyiham' },
]

export const header = { write: 'Menga yozing', menu: 'Menyu', navLabel: 'Bo‘limlar' }

export const hero = {
  title: 'G‘oyadan chiroyli sahifagacha',
  lead: 'Salom, men Oynura, veb-dizaynerman.',
  play: 'CSS’ni o‘zgartirib ko‘ring',
  write: 'Menga yozing',
  art: 'Chizma: ish stoli, monitorda kod va sahifa, yonida kitoblar ustida quloqchin va o‘simlik.',
}

export const playground = {
  title: 'Kodni o‘zgartiring, karta o‘zgaradi',
  text: 'Quyidagi CSS haqiqiy: ekranda ko‘rayotgan qoidalaringiz namuna kartaga aynan shunday qo‘llanadi.',
  file: 'namuna.css',
  colorLabel: 'Fon rangi',
  colors: [
    { name: 'Sariq', bg: '#ffd36e', fg: '#47122f' },
    { name: 'Pushti', bg: '#e8a9b3', fg: '#47122f' },
    { name: 'Och pushti', bg: '#fcebec', fg: '#47122f' },
    { name: 'Vino', bg: '#47122f', fg: '#fcebec' },
  ],
  sliders: [
    { key: 'radius', label: 'Burchak yumaloqligi', min: 0, max: 64, step: 2, unit: 'px' },
    { key: 'gap', label: 'Oraliq', min: 4, max: 40, step: 2, unit: 'px' },
    { key: 'padding', label: 'Ichki bo‘shliq', min: 12, max: 48, step: 2, unit: 'px' },
    { key: 'weight', label: 'Sarlavha qalinligi', min: 300, max: 900, step: 100, unit: '' },
  ],
  start: { color: 0, radius: 28, gap: 14, padding: 28, weight: 700 },
  presetsLabel: 'Tayyor uslublar',
  presets: [
    { name: 'Yumshoq', values: { color: 1, radius: 64, gap: 20, padding: 40, weight: 500 } },
    { name: 'Qat’iy', values: { color: 3, radius: 4, gap: 10, padding: 24, weight: 900 } },
  ],
  reset: 'Boshlang‘ich holat',
  copy: 'CSS nusxalash',
  copied: 'CSS nusxalandi',
  copyFail: 'Nusxalab bo‘lmadi. Kodni belgilab, Ctrl+C bosing.',
  card: { title: 'Oynura', text: 'Veb-dizayner', chips: ['HTML', 'CSS'] },
}

export const about = {
  title: 'Men haqimda',
  text: 'Men veb-dizayn sohasi bilan shug‘ullanaman va estetik jihatdan chiroyli interfeyslar yaratishga qiziqaman. Dizayn g‘oyalarimni HTML va CSS yordamida veb-sahifa ko‘rinishiga keltira olaman.',
  goal: 'Maqsadim: har bir foydalanuvchi uchun tushunarli va esda qolarli raqamli tajriba yaratish.',
}

export const directions = {
  title: 'Nima qilaman',
  items: [
    { art: 'design', title: 'Veb-dizayn', text: 'Zamonaviy va chiroyli veb-sayt dizaynlari.' },
    { art: 'interface', title: 'Interfeys', text: 'Foydalanuvchi uchun tushunarli va qulay interfeyslar.' },
    { art: 'code', title: 'HTML va CSS', text: 'Dizayn g‘oyasini veb-sahifa ko‘rinishiga keltirish.' },
  ],
}

export const skills = {
  title: 'Texnologiyalar',
  hint: 'Har bir chizma o‘sha narsa nima qilishini ko‘rsatadi. Ustiga olib boring.',
  // Texnologiya qo‘shish: kerakli guruhning items ro‘yxatiga { name, note } yozing.
  // O‘z chizmasi bo‘lishi uchun components/Demos.jsx dagi demos ga shu nom bilan qo‘shing (bo‘lmasa umumiy chizma chiqadi).
  groups: [
    {
      title: 'Dizayn',
      items: [
        { name: 'UX/UI dizayn', note: 'qulay va tushunarli interfeys' },
        { name: 'Responsive dizayn', note: 'har xil ekranga moslash' },
      ],
    },
    {
      title: 'HTML va CSS',
      items: [
        { name: 'HTML', note: 'sahifa tuzilmasi' },
        { name: 'CSS', note: 'rang va shakl' },
        { name: 'Flexbox', note: 'bir qatorda joylash' },
        { name: 'CSS Grid', note: 'katakli joylashuv' },
        { name: 'CSS animatsiya', note: 'harakat' },
      ],
    },
    {
      title: 'Frontend',
      items: [
        { name: 'React.js', note: 'sahifani komponentlardan yig‘ish' },
        { name: 'Tailwind CSS', note: 'tayyor klasslar bilan bezash' },
      ],
    },
  ],
}

export const work = {
  title: 'Loyiham',
  open: 'Loyiha tafsilotlari',
  illustration: 'Illyustratsiya, saytning asl surati emas',
  linkLabel: 'Saytni ko‘rish',
  toolsLabel: 'Vositalar',
}

export const projects = [
  {
    title: 'Shaxsiy Portfolio Veb-sayti',
    text: 'O‘zim haqimdagi ma’lumotlar va ko‘nikmalarimni namoyish etish uchun qorong‘i (Dark mode) uslubdagi zamonaviy sahifa dizayni va tuzilmasini tayyorladim.',
    tools: ['HTML', 'CSS'],
    details: [
      { title: 'Maqsad', text: 'O‘zim haqimdagi ma’lumotlar va ko‘nikmalarimni namoyish etish.' },
      { title: 'Uslub', text: 'Qorong‘i (Dark mode) uslubdagi zamonaviy sahifa.' },
      { title: 'Bajarilgan ish', text: 'Sahifa dizayni va tuzilmasini tayyorladim.' },
    ],
    // Rasm (public/ ichida, masalan '/loyiha.jpg') va havola bo‘lsa shu yerga yozing
    image: '',
    link: '',
  },
]

export const contact = {
  title: 'Menga yozing',
  items: [
    { label: 'Email', value: 'yangiboyevaoynura277@gmail.com', href: 'mailto:yangiboyevaoynura277@gmail.com' },
    { label: 'Telegram', value: '@aiinurrrraaa', href: 'https://t.me/aiinurrrraaa' },
  ],
  top: 'Yuqoriga',
  copy: 'Nusxalash',
  copied: 'Email nusxalandi',
  copyFail: 'Nusxalab bo‘lmadi. Manzilni belgilab oling.',
  open: 'Telegramda yozish',
}
