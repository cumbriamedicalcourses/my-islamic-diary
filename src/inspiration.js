// Daily verses (Qur'an, Sahih International translation). One per day, in order.
export const VERSES = [
  { text: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.', ref: 'Al-Baqarah 2:152' },
  { text: 'Unquestionably, by the remembrance of Allah hearts are assured.', ref: "Ar-Ra'd 13:28" },
  { text: 'For indeed, with hardship [will be] ease. Indeed, with hardship [will be] ease.', ref: 'Ash-Sharh 94:5-6' },
  { text: 'And when My servants ask you concerning Me, indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.', ref: 'Al-Baqarah 2:186' },
  { text: 'Allah does not charge a soul except [with that within] its capacity.', ref: 'Al-Baqarah 2:286' },
  { text: 'If you are grateful, I will surely increase you [in favor].', ref: 'Ibrahim 14:7' },
  { text: 'And whoever relies upon Allah, then He is sufficient for him.', ref: 'At-Talaq 65:3' },
  { text: 'O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.', ref: 'Al-Baqarah 2:153' },
  { text: 'Indeed, prayer prohibits immorality and wrongdoing, and the remembrance of Allah is greater.', ref: "Al-'Ankabut 29:45" },
  { text: 'Do not despair of the mercy of Allah. Indeed, Allah forgives all sins.', ref: 'Az-Zumar 39:53' },
  { text: 'And your Lord is going to give you, and you will be satisfied.', ref: 'Ad-Duha 93:5' },
  { text: 'My Lord, increase me in knowledge.', ref: 'Ta-Ha 20:114' },
  { text: "And your Lord says, 'Call upon Me; I will respond to you.'", ref: 'Ghafir 40:60' },
  { text: 'Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.', ref: 'Al-Baqarah 2:201' },
  { text: 'O you who have believed, remember Allah with much remembrance.', ref: 'Al-Ahzab 33:41' },
  { text: 'And He is with you wherever you are.', ref: 'Al-Hadid 57:4' },
  { text: 'And We are closer to him than [his] jugular vein.', ref: 'Qaf 50:16' },
  { text: 'And be patient, for indeed, Allah does not allow to be lost the reward of those who do good.', ref: 'Hud 11:115' },
  { text: 'So do not weaken and do not grieve, and you will be superior if you are [true] believers.', ref: "Ali 'Imran 3:139" },
  { text: 'Indeed, the most noble of you in the sight of Allah is the most righteous of you.', ref: 'Al-Hujurat 49:13' },
  { text: 'And when you have decided, then rely upon Allah. Indeed, Allah loves those who rely [upon Him].', ref: "Ali 'Imran 3:159" },
  { text: 'And despair not of relief from Allah.', ref: 'Yusuf 12:87' },
  { text: 'And whatever good you put forward for yourselves, you will find it with Allah.', ref: 'Al-Baqarah 2:110' },
  { text: 'Indeed, the mercy of Allah is near to the doers of good.', ref: "Al-A'raf 7:56" },
  { text: 'So which of the favors of your Lord would you deny?', ref: 'Ar-Rahman 55:13' },
  { text: 'But perhaps you hate a thing and it is good for you; and perhaps you love a thing and it is bad for you. And Allah knows, while you know not.', ref: 'Al-Baqarah 2:216' },
  { text: 'Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy.', ref: "Ali 'Imran 3:8" },
  { text: 'So fear Allah as much as you are able and listen and obey and spend [in the way of Allah]; it is better for your selves.', ref: 'At-Taghabun 64:16' },
  { text: 'O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous.', ref: 'Al-Baqarah 2:183' },
  { text: 'And seek help through patience and prayer.', ref: 'Al-Baqarah 2:45' },
];

export function verseOfTheDay(d = new Date()) {
  const start = new Date(d.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((d - start) / 86400000);
  return VERSES[dayOfYear % VERSES.length];
}
