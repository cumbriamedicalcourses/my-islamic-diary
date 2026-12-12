// Daily hadith, from Sahih al-Bukhari and Sahih Muslim only.
// Wording is the English translation shown on sunnah.com for each reference
// (checked 12 Dec 2026). "…" marks where a longer hadith has been shortened.
// Keep each `url` pointing at the exact sunnah.com page for that reference.
const P = 'The Prophet ﷺ said';
const Q = 'The Prophet ﷺ said that Allah says';
const h = (intro, text, ref, slug) => ({ intro, text, ref, url: `https://sunnah.com/${slug}` });

export const HADITH = [
  h(P, 'The reward of deeds depends upon the intentions and every person will get the reward according to what he has intended.', 'Sahih al-Bukhari 1', 'bukhari:1'),
  h(P, 'None of you will have faith till he wishes for his (Muslim) brother what he likes for himself.', 'Sahih al-Bukhari 13', 'bukhari:13'),
  h(P, '…the most beloved deed to Allah is the most regular and constant even if it were little.', 'Sahih al-Bukhari 6464', 'bukhari:6464'),
  h(P, 'Charity does not decrease wealth, no one forgives another except that Allah increases his honor, and no one humbles himself for the sake of Allah except that Allah raises his status.', 'Sahih Muslim 2588', 'muslim:2588'),
  h(P, 'The strong is not the one who overcomes the people by his strength, but the strong is the one who controls himself while in anger.', 'Sahih al-Bukhari 6114', 'bukhari:6114'),
  h(P, 'Religion is very easy and whoever overburdens himself in his religion will not be able to continue in that way…', 'Sahih al-Bukhari 39', 'bukhari:39'),
  h(P, 'Cleanliness is half of faith… prayer is a light…', 'Sahih Muslim 223', 'muslim:223'),
  h(P, "There are two expressions which are very easy for the tongue to say, but they are very heavy in the balance and are very dear to The Beneficent (Allah), and they are, 'Subhan Allah Al-'Azim' and 'Subhan Allah wa bihamdihi.'", 'Sahih al-Bukhari 6406', 'bukhari:6406'),
  h(P, 'That is the example of the five prayers with which Allah blots out (annuls) evil deeds.', 'Sahih al-Bukhari 528', 'bukhari:528'),
  h(P, 'Fasting is a shield (or a screen or a shelter).', 'Sahih al-Bukhari 1894', 'bukhari:1894'),
  h(P, 'There are two blessings that many people are deceived into losing: health and free time.', 'Sahih al-Bukhari 6412', 'bukhari:6412'),
  h(P, "The best among you (Muslims) are those who learn the Qur'an and teach it.", 'Sahih al-Bukhari 5027', 'bukhari:5027'),
  h(P, 'Strange are the ways of a believer for there is good in every affair of his… if he has an occasion to feel delight, he thanks (God), thus there is a good for him in it, and if he gets into trouble and shows resignation (and endures it patiently), there is a good for him in it.', 'Sahih Muslim 2999', 'muslim:2999'),
  h(P, 'You see the believers as regards their being merciful among themselves and showing love among themselves and being kind, resembling one body, so that, if any part of the body is not well then the whole body shares the sleeplessness (insomnia) and fever with it.', 'Sahih al-Bukhari 6011', 'bukhari:6011'),
  h(P, '…(saying) a good word is also Sadaqa, and every step taken on one\'s way to offer the compulsory prayer (in the mosque) is also Sadaqa and to remove a harmful thing from the way is also Sadaqa.', 'Sahih al-Bukhari 2989', 'bukhari:2989'),
  h(P, "Whoever observes fasts during the month of Ramadan out of sincere faith, and hoping to attain Allah's rewards, then all his past sins will be forgiven.", 'Sahih al-Bukhari 38', 'bukhari:38'),
  h(P, 'When a man dies, his acts come to an end, but three, recurring charity, or knowledge (by which people) benefit, or a pious child, who prays for him (for the deceased).', 'Sahih Muslim 1631', 'muslim:1631'),
  h(P, 'Be in this world as if you were a stranger or a traveler.', 'Sahih al-Bukhari 6416', 'bukhari:6416'),
  h(P, 'Save yourself from Hell-fire even by giving half a date-fruit in charity.', 'Sahih al-Bukhari 1417', 'bukhari:1417'),
  h(Q, 'I am just as My slave thinks I am (i.e. I am able to do for him what he thinks I can do for him) and I am with him if He remembers Me…', 'Sahih al-Bukhari 7405', 'bukhari:7405'),
  h(P, 'The best among you are the best in character (having good manners).', 'Sahih al-Bukhari 6035', 'bukhari:6035'),
  h(P, "Don't consider anything insignificant out of good things even if it is that you meet your brother with a cheerful countenance.", 'Sahih Muslim 2626', 'muslim:2626'),
  h(P, '…Whoever fulfilled the needs of his brother, Allah will fulfill his needs; whoever brought his (Muslim) brother out of a discomfort, Allah will bring him out of the discomforts of the Day of Resurrection…', 'Sahih al-Bukhari 2442', 'bukhari:2442'),
  h(P, 'A strong believer is better and is more lovable to Allah than a weak believer, and there is good in everyone…', 'Sahih Muslim 2664', 'muslim:2664'),
  h(P, 'Gabriel continued to recommend me about treating the neighbors Kindly and politely so much so that I thought he would order me to make them as my heirs.', 'Sahih al-Bukhari 6014', 'bukhari:6014'),
  h(P, 'Whoever loves that he be granted more wealth and that his lease of life be prolonged then he should keep good relations with his Kith and kin.', 'Sahih al-Bukhari 5986', 'bukhari:5986'),
  h(P, 'Verily Allah does not look to your faces and your wealth but He looks to your heart and to your deeds.', 'Sahih Muslim 2564c', 'muslim:2564c'),
  h(Q, '…My slave keeps on coming closer to Me through performing Nawafil (praying or doing extra deeds besides what is obligatory) till I love him…', 'Sahih al-Bukhari 6502', 'bukhari:6502'),
  h(P, '…Allah is at the back of a servant so long as the servant is at the back of his brother, and he who treads the path in search of knowledge, Allah would make that path easy, leading to Paradise for him…', 'Sahih Muslim 2699a', 'muslim:2699a'),
  h(P, '…anybody who believes in Allah and the Last Day should talk what is good or keep quiet.', 'Sahih al-Bukhari 6018', 'bukhari:6018'),
];

export function hadithOfTheDay(d = new Date()) {
  const start = new Date(d.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((d - start) / 86400000);
  return HADITH[dayOfYear % HADITH.length];
}
