export const contact = {
  legalName: 'Centro Tinig ng Arkanghel Inc',
  branches: [
    {
      id: 'binan',
      label: 'Biñan, Laguna',
      addressLines: [
        'Blk 28 Lot 25 Davao St.',
        'South City Homes Subdivision',
        'Brgy. Santo Tomas, Biñan, Laguna',
      ],
      addressOneLine:
        'Blk 28 Lot 25 Davao St., South City Homes Subdivision, Brgy. Santo Tomas, Biñan, Laguna',
    },
    {
      id: 'pasay',
      label: 'Malibay, Pasay City',
      addressLines: ['182 Ascaño St.', 'Malibay, Pasay City'],
      addressOneLine: '182 Ascaño St., Malibay, Pasay City',
    },
  ],
  phoneDisplay: '+63 923 958 7902',
  phoneTel: '+639239587902',
  facebookName: 'Centro Tinig ng Arkanghel Inc',
  facebookUrl: 'https://www.facebook.com/centro.hgmi',
  messaging: [
    {
      id: 'viber',
      name: 'Viber',
      href: 'viber://chat?number=639239587902',
      icon: '/icons/viber.svg',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      href: 'https://wa.me/639239587902',
      icon: '/icons/whatsapp.svg',
    },
    {
      id: 'telegram',
      name: 'Telegram',
      href: 'https://t.me/+639239587902',
      icon: '/icons/telegram.svg',
    },
  ],
} as const;