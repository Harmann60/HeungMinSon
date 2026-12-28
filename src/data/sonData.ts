const bundesliga = 'https://datencenter.dfb.de/en/data-center/people/heung-min-son/player'
const spurs = 'https://www.tottenhamhotspur.com/the-club/history/legends/heung-min-son'
const gold = 'https://www.tottenhamhotspur.com/news/983012/its-gold-for-sonny'

export const reviewedOn = '28 December 2026'

// Dates refer to the linked publications, not necessarily the match dates.
export const news = [
  {
    published: '2026-12-26', date: '26 Dec 2026', publisher: 'ChosunBiz',
    title: 'Son finishes his second MLS season with 15 assists, up from three',
    url: 'https://biz.chosun.com/en/en-sports/2026/12/26/VG3UHJ4IUJDBJDQAT25S427JZI/',
  },
  {
    published: '2026-12-18', date: '18 Dec 2026', publisher: 'Reuters via The Star',
    title: 'Robert Moreno confirms Son remains South Korea captain',
    url: 'https://www.thestar.com.my/sport/football/2026/12/18/soccer-son-to-remain-south-korea-captain-says-coach-moreno',
  },
  {
    published: '2026-12-04', date: '4 Dec 2026', publisher: 'LAFC',
    title: 'LAFC names Son in its 2027 Sprint Season squad',
    url: 'https://www.lafc.com/news/lafc-announces-roster-moves-ahead-of-2027-mls-sprint-season',
  },
  {
    published: '2026-10-06', date: '6 Oct 2026', publisher: 'Korea FA',
    title: 'Son breaks South Korea’s men’s scoring record against Uzbekistan',
    url: 'https://www.kfa.or.kr/layer_popup/popup_live.php?act=news_tv_detail&div_code=news&idx=28357',
  },
]

export const careerChapters = [
  {
    club: 'Hamburger SV', short: 'Hamburg', years: '2010–2013',
    thumb: 'hamburg', focus: '50% 17%', image: 'northern-derby', position: '50% 4%',
    alt: 'Son challenging Eljero Elia in the northern German derby',
    story: 'Son left South Korea for Hamburg at 16. Two years later, on his Bundesliga debut in Cologne, he lifted the ball over the keeper and scored.',
    competition: 'Bundesliga', matches: 73, goals: 20, source: bundesliga,
  },
  {
    club: 'Bayer Leverkusen', short: 'Leverkusen', years: '2013–2015',
    thumb: 'leverkusen-2014', focus: '50% 17%', image: 'leverkusen-shot', position: '40% 45%',
    alt: 'Son striking the ball in Bayer Leverkusen’s black and red shirt',
    story: 'In November 2013, Son faced Hamburg for the first time since leaving the club. He scored twice in the opening 16 minutes and completed his first Bundesliga hat-trick after the break.',
    competition: 'Bundesliga', matches: 62, goals: 21, source: bundesliga,
  },
  {
    club: 'Tottenham Hotspur', short: 'Spurs', years: '2015–2025',
    thumb: 'spurs-away', focus: '50% 16%', image: 'moscow', position: '50% 6%',
    alt: 'Son playing for Tottenham in the Champions League in Moscow',
    story: 'Son shared the Golden Boot with Mohamed Salah in 2022. Three seasons later, he walked up to the podium in Bilbao as captain and lifted the Europa League trophy.',
    competition: 'Premier League', matches: 333, goals: 127,
    source: 'https://www.premierleague.com/en/players/85971/son-heung-min/overview',
  },
  {
    club: 'Los Angeles FC', short: 'LAFC', years: 'From 2025',
    thumb: 'lafc-174', focus: '50% 15%', image: 'freese', position: '40% 45%',
    alt: 'Son closing in on New York City goalkeeper Matt Freese',
    story: 'Son scored nine goals and supplied three assists in ten regular-season games in 2025. In 2026 he made 31 appearances, scoring seven goals and setting up 15 more.',
    competition: 'MLS regular seasons, 2025–26', matches: 41, goals: 16,
    source: 'https://www.mlssoccer.com/players/son-heung-min/stats/',
  },
  {
    club: 'South Korea', short: 'Korea', years: 'From 2010',
    thumb: 'mexico', focus: '50% 20%', image: 'brasilia', position: '57% 45%',
    alt: 'Supporters reaching over the barrier to embrace Son at the Olympics in Brasília',
    story: 'Son made his senior debut against Syria in December 2010. On 6 October 2026, he scored against Uzbekistan to pass Cha Bum-kun as South Korea’s leading men’s goalscorer.',
    competition: 'Senior internationals to 17 Nov 2026', matches: 153, goals: 59,
    source: 'https://www.kfa.or.kr/archive/etc_record.php',
  },
]

export const moments = [
  {
    title: 'Black & gold', place: 'Los Angeles', date: '6 August 2025', image: 'lafc-celebrate',
    alt: 'Son celebrating with arms outstretched for Los Angeles FC', position: '45% 16%',
    story: 'After 454 appearances and 173 goals in all competitions for Spurs, Son crossed the Atlantic. Los Angeles FC introduced him as their new number seven on 6 August 2025.',
    source: 'https://www.lafc.com/news/lafc-signs-global-football-icon-son-heung-min', link: 'LAFC announcement',
  },
  {
    title: 'The trophy lift', place: 'Bilbao', date: '21 May 2025', image: 'mural',
    alt: 'A mural of Son lifting the Europa League trophy on a Tottenham street', position: '50% 40%',
    story: 'A decade in north London came down to one night in Spain. Spurs beat Manchester United 1–0 and Son lifted the Europa League trophy. Back in Tottenham, that moment covers the side of a building.',
    source: spurs, link: 'Tottenham Hotspur',
  },
  {
    title: 'Golden Boot', place: 'Norwich', date: '22 May 2022', image: 'goldenboot',
    alt: 'Son holding the Premier League Golden Boot', position: '50% 12%',
    story: 'Two goals on the last day at Norwich brought Son level with Mohamed Salah on 23. They shared the Golden Boot, making Son the first Asian player to win the Premier League award.',
    source: 'https://www.tottenhamhotspur.com/news/990843/heung-min-son-makes-history-as-he-joins-our-list-of-golden-boot-winners',
    link: 'Spurs match story',
  },
  {
    title: 'Twelve seconds', place: 'London', date: '7 December 2019', image: 'puskas',
    alt: 'Son racing through the Burnley defence', position: '66% 50%',
    story: 'The ball dropped to Son just outside his own box. Twelve seconds later, he had beaten the Burnley defence and slipped the ball past Nick Pope. The run won the 2020 FIFA Puskás Award.',
    source: 'https://inside.fifa.com/news/son-covers-entire-pitch-for-solo-strike', link: 'FIFA goal story',
  },
  {
    title: 'The early double', place: 'Manchester', date: '17 April 2019', image: 'spurs-2017',
    alt: 'Son carrying the ball in a white Tottenham shirt in 2017', position: '35% 25%',
    story: 'With barely ten minutes gone, Son had already scored twice at Manchester City. City were back in front by the 21st minute. Spurs eventually went through on away goals after a 4–4 aggregate draw.',
    source: 'https://www.uefa.com/uefachampionsleague/news/0250-0e999aee96ca-0b7d18bcada0-1000/', link: 'UEFA match report',
  },
  {
    title: 'Gold for Korea', place: 'Bogor', date: '1 September 2018', image: 'asiancup-2019',
    alt: 'Son wearing the armband for Korea at the 2019 Asian Cup', position: '48% 20%',
    story: 'After 90 goalless minutes against Japan, Lee Seung-woo and Hwang Hee-chan struck in extra time. Captain Son and his teammates held on for a 2–1 win and an Asian Games gold medal.',
    source: gold, link: 'Final report',
  },
  {
    title: 'Stoppage time in Kazan', place: 'Kazan', date: '27 June 2018', image: 'kazan',
    alt: 'Son chasing the ball against Germany at the 2018 World Cup', position: '50% 40%',
    story: 'Germany sent goalkeeper Manuel Neuer upfield in search of an equaliser. Son chased a long ball into the empty half and rolled it into the net in the sixth minute of added time. Korea beat the defending world champions 2–0.',
    source: 'https://www.fifa.com/en/articles/100-great-world-cup-moments-kazan-calamity-for-holders-germany-96',
    link: 'FIFA match story',
  },
]

export const galleryFilters = ['All', 'Bundesliga', 'Spurs', 'LAFC', 'Korea', 'Portraits'] as const
export type GalleryFilter = typeof galleryFilters[number]
export interface Photo {
  image: string
  title: string
  category: Exclude<GalleryFilter, 'All'>
  alt: string
  position?: string
}
export const photos: Photo[] = [
  { image: 'new-york', title: 'Away in New York', category: 'LAFC', alt: 'Son getting to the ball ahead of Agustín Ojeda', position: '51% 45%' },
  { image: 'korea-camera-22', title: 'In the frame', category: 'Korea', alt: 'Son framing the camera with his hands in a red Korea shirt' },
  { image: 'seoul-spurs', title: 'Seoul homecoming', category: 'Spurs', alt: 'Son greeting fans in Seoul in his Spurs kit' },
  { image: 'lafc-tunnel', title: 'The walk out', category: 'LAFC', alt: 'Gold number seven on Son’s back in the tunnel' },
  { image: 'zenit', title: 'European nights', category: 'Bundesliga', alt: 'Son in Leverkusen red against Zenit', position: '50% 2%' },
  { image: 'rostov', title: 'Korea v Mexico', category: 'Korea', alt: 'Son facing a Mexico defender in Rostov at the 2018 World Cup', position: '35% 35%' },
  { image: 'league-cup', title: 'The League Cup', category: 'Spurs', alt: 'Son and Lisandro Martínez in the League Cup quarter-final' },
  { image: 'open-training', title: 'Open training', category: 'Korea', alt: 'Son smiling at a Korea open training session' },
  { image: 'spurs-heart', title: 'For the fans', category: 'Spurs', alt: 'Son making a heart with his hands under the stadium lights' },
  { image: 'bfa-2023', title: 'The smile', category: 'Portraits', alt: 'Son smiling in a blue T-shirt' },
  { image: 'lafc-187', title: 'Under the lights', category: 'LAFC', alt: 'Son looking across the field in LAFC black and gold' },
  { image: 'autographs', title: 'The Korea tour', category: 'Bundesliga', alt: 'Son signing autographs with his Leverkusen teammates in Korea' },
  { image: 'asian-cup', title: 'The starting eleven', category: 'Korea', alt: 'South Korea lining up for the 2019 Asian Cup match against Bahrain', position: '50% 48%' },
  { image: 'old-trafford', title: 'Seven and ten', category: 'Spurs', alt: 'Son walking towards Harry Kane and his teammates at Old Trafford' },
  { image: 'lafc-ball', title: 'White and gold', category: 'LAFC', alt: 'Son holding the ball in LAFC’s white kit' },
  { image: 'korea-tunnel', title: 'Arrival', category: 'Korea', alt: 'Son in a black Korea team tracksuit' },
  { image: 'bfa-2022', title: 'Best Footballer in Asia', category: 'Spurs', alt: 'Son in white holding a football award' },
  { image: 'lafc-197', title: 'Into space', category: 'LAFC', alt: 'Son sprinting with the ball for LAFC' },
  { image: 'hospital', title: 'A shirt to keep', category: 'Bundesliga', alt: 'Son signing a young supporter’s white shirt during a hospital visit' },
  { image: 'germany', title: 'Eyes up', category: 'Korea', alt: 'Son and a Germany player looking up during their World Cup match' },
  { image: 'lafc-106', title: 'Reading the game', category: 'LAFC', alt: 'Son facing a teammate on the field for LAFC', position: '68% 40%' },
  { image: 'titan-2018', title: 'Hotspur Way', category: 'Spurs', alt: 'Son with an award above the training pitches at Tottenham' },
  { image: 'korea-wc2018', title: 'International duty', category: 'Portraits', alt: 'Son smiling in a suit and team tie' },
  { image: 'lafc-team', title: 'Arms wide', category: 'LAFC', alt: 'LAFC players celebrating in front of the goal in New York' },
  { image: 'leverkusen-unveiling', title: 'At the BayArena', category: 'Bundesliga', alt: 'Son holding a Bayer Leverkusen shirt at the stadium' },
  { image: 'editorial-blue', title: 'At training', category: 'Korea', alt: 'Son in a Korea warm-up jacket at the edge of the pitch' },
  { image: 'lafc-12', title: 'Before kick-off', category: 'Portraits', alt: 'A portrait of Son on the pitch before a match' },
  { image: 'warmup', title: 'In the warm-up', category: 'Korea', alt: 'Son warming up in a striped top and red shorts' },
  { image: 'korea-2022', title: 'Home from Qatar', category: 'Portraits', alt: 'Son in a suit at a reception in South Korea' },
  { image: 'spurs-huddle', title: 'Together at Old Trafford', category: 'Spurs', alt: 'A view from the stands of the Tottenham players gathering on the pitch', position: '55% 50%' },
  { image: 'turf', title: 'A moment on the grass', category: 'LAFC', alt: 'Son sitting on the grass under the floodlights', position: '27% 50%' },
  { image: 'lafc-138', title: 'Holding the line', category: 'LAFC', alt: 'Son watching for a pass at midfield', position: '45% 40%' },
  { image: 'lafc-211', title: 'The away end', category: 'LAFC', alt: 'Son applauding the travelling supporters' },
]

export function photoUrl(image: string) {
  if (image === 'goldenboot') return '/images/son/goldenboot.webp'
  if (image === 'puskas') return '/images/son/puskas.jpeg'
  return '/images/son/son-' + image + (image === 'korea-wc2018' ? '.png' : '.jpg')
}
