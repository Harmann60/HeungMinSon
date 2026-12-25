const bundesliga = 'https://www.bundesliga.com/en/bundesliga/news/heung-min-son-tottenham-spurs-leverkusen-hamburg-made-in-bundesliga-3293-2268'
const spurs = 'https://www.tottenhamhotspur.com/the-club/history/legends/heung-min-son'
const gold = 'https://www.tottenhamhotspur.com/news/983012/its-gold-for-sonny'

export const careerChapters = [
  {
    club: 'Hamburger SV', years: '2010–13', image: 'hamburg', position: '50% 22%',
    story: 'Son left South Korea for Hamburg at 16. Two years later, on his Bundesliga debut in Cologne, he lifted the ball over the keeper and scored.',
    source: bundesliga, link: 'Bundesliga profile',
  },
  {
    club: 'Bayer Leverkusen', years: '2013–15', image: 'leverkusen-2014', position: '50% 18%',
    story: 'His first Bundesliga hat-trick came against his old teammates from Hamburg. Across his two German clubs he scored 41 goals in 135 league games.',
    source: bundesliga, link: 'Bundesliga profile',
  },
  {
    club: 'Tottenham Hotspur', years: '2015–25', image: 'spurs-away', position: '50% 30%',
    story: 'Ten seasons, 454 appearances and 173 goals in a Spurs shirt. In May 2025, Son lifted the Europa League trophy as captain in Bilbao.',
    source: spurs, link: 'Spurs profile',
  },
  {
    club: 'Los Angeles FC', years: 'From 2025', image: 'lafc-174', position: '50% 40%',
    story: 'Son took the number seven shirt to Los Angeles in August 2025. He scored nine times in his first ten regular-season games in Major League Soccer.',
    source: 'https://www.lafc.com/players/son-heung-min/stats/', link: 'MLS statistics',
  },
  {
    club: 'South Korea', years: 'From 2010', image: 'camera-korea', position: '50% 24%',
    story: 'His senior international debut came in 2010. Eight years later he captained Korea to Asian Games gold. At the 2022 World Cup, a pass through the legs of a defender set up Hwang Hee-chan’s winner against Portugal.',
    source: gold, link: 'Asian Games report',
  },
]

export const moments = [
  {
    title: 'The trophy lift', place: 'Bilbao', date: '21 May 2025', image: 'mural',
    alt: 'A mural of Son lifting the Europa League trophy on a Tottenham street', position: '50% 40%',
    story: 'A decade in north London came down to one night in Spain. Spurs beat Manchester United 1–0 and Son lifted the Europa League trophy. Back in Tottenham, that moment covers the side of a building.',
    source: spurs, link: 'Tottenham Hotspur',
  },
  {
    title: 'Black & gold', place: 'Los Angeles', date: '6 August 2025', image: 'lafc-celebrate',
    alt: 'Son celebrating with arms outstretched for Los Angeles FC', position: '45% 36%',
    story: 'LAFC announced Son’s arrival from Tottenham. The shirt changed from white to black and gold. The number on his back stayed the same.',
    source: 'https://www.lafc.com/news/lafc-signs-global-football-icon-son-heung-min', link: 'LAFC announcement',
  },
  {
    title: 'Golden Boot', place: 'Norwich', date: '22 May 2022', image: 'goldenboot',
    alt: 'Son holding the Premier League Golden Boot', position: '50% 28%',
    story: 'Two goals on the last day at Norwich brought Son level with Mohamed Salah on 23. They shared the Golden Boot, making Son the first Asian player to win the Premier League award.',
    source: 'https://www.tottenhamhotspur.com/news/990843/heung-min-son-makes-history-as-he-joins-our-list-of-golden-boot-winners',
    link: 'Spurs match story',
  },
  {
    title: 'Twelve seconds', place: 'London', date: '7 December 2019', image: 'puskas',
    alt: 'Son racing through the Burnley defence', position: '66% 50%',
    story: 'The ball dropped to Son just outside his own box. Twelve seconds later, he had beaten the Burnley defence and slipped the ball past Nick Pope. The run won the 2020 FIFA Puskás Award.',
    source: 'https://inside.fifa.com/en/news/son-covers-entire-pitch-for-solo-strike', link: 'FIFA goal story',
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
]

export interface ArchiveItem {
  club: string
  season: string
  category: 'Club' | 'Korea' | 'Boots'
  colors: [string, string, string]
  pattern: 'classic' | 'fade' | 'pinstripe' | 'band' | 'boot'
  story: string
  number?: string
}

// A graphic interpretation of each colourway, not a replica kit catalogue.
export const archiveItems: ArchiveItem[] = [
  { club: 'Tottenham Hotspur', season: '2024–25', category: 'Club', colors: ['#fafafa','#112047','#112047'], pattern: 'band',
    story: 'White with navy sleeves. The shirt Son wore on the night he lifted the Europa League trophy in Bilbao.' },
  { club: 'South Korea', season: '2022', category: 'Korea', colors: ['#f12f2d','#191c2c','#172033'], pattern: 'classic',
    story: 'Son played the World Cup in a protective face mask. His stoppage-time assist against Portugal helped Korea reach the last 16.' },
  { club: 'Los Angeles FC', season: '2025', category: 'Club', colors: ['#191918','#c3a064','#dfbd79'], pattern: 'pinstripe',
    story: 'Gold pinstripes on black marked the start of Son’s time in Major League Soccer. He kept the number he wore in London.' },
  { club: 'X Crazyfast', season: '2023', category: 'Boots', colors: ['#ff7ebf','#3c47c4','#dffe48'], pattern: 'boot',
    story: 'Son’s first signature adidas boots took their bright pink, blue and yellow colours from the city lights of South Korea.' },
  { club: 'Tottenham Hotspur', season: '2021–22', category: 'Club', colors: ['#fff','#fafafa','#111c49'], pattern: 'classic',
    story: 'An almost entirely white shirt for the season Son scored 23 league goals and shared the Golden Boot with Mohamed Salah.' },
  { club: 'Tottenham Hotspur', season: '2018–19', category: 'Club', colors: ['#128d88','#142555','#fcfcf2'], pattern: 'fade',
    story: 'The green third shirt from Tottenham’s run to the Champions League final. Son scored three times across the two quarter-final legs.' },
  { club: 'South Korea', season: '2018', category: 'Korea', colors: ['#db1c35','#22315c','#fff'], pattern: 'classic',
    story: 'The red of the national team. Son captained Korea to the gold medal in Indonesia after an extra-time win over Japan.' },
  { club: 'Bayer Leverkusen', season: '2013–15', category: 'Club', colors: ['#191a1a','#e62636','#fff'], pattern: 'band',
    story: 'Son wore seven at Leverkusen, playing Champions League football and scoring his first Bundesliga hat-trick against Hamburg.' },
  { club: 'Hamburger SV', season: '2010–11', category: 'Club', colors: ['#fff','#1759a8','#121b29'], pattern: 'classic', number: '40',
    story: 'Before the seven came the number 40. Son scored on his Bundesliga debut for Hamburg at 18.' },
]

export const galleryFilters = ['All', 'Spurs', 'LAFC', 'Korea', 'Portraits'] as const
export type GalleryFilter = typeof galleryFilters[number]
export interface Photo {
  image: string
  title: string
  category: Exclude<GalleryFilter, 'All'>
  alt: string
  position?: string
}
export const photos: Photo[] = [
  { image: 'lafc-197', title: 'Into space', category: 'LAFC', alt: 'Son sprinting with the ball for LAFC' },
  { image: 'seoul-spurs', title: 'Seoul homecoming', category: 'Spurs', alt: 'Son greeting fans in Seoul in his Spurs kit' },
  { image: 'korea-camera-22', title: 'In the frame', category: 'Korea', alt: 'Son framing the camera with his hands in a red Korea shirt' },
  { image: 'lafc-tunnel', title: 'The walk out', category: 'LAFC', alt: 'Gold number seven on Son’s back in the tunnel' },
  { image: 'spurs-heart', title: 'For the fans', category: 'Spurs', alt: 'Son making a heart with his hands under the stadium lights' },
  { image: 'bfa-2023', title: 'The smile', category: 'Portraits', alt: 'Son smiling in a blue T-shirt' },
  { image: 'lafc-106', title: 'Reading the game', category: 'LAFC', alt: 'Son facing a teammate on the field for LAFC', position: '68% 40%' },
  { image: 'korea-tunnel', title: 'Arrival', category: 'Korea', alt: 'Son in a black Korea team tracksuit' },
  { image: 'bfa-2022', title: 'Best Footballer in Asia', category: 'Spurs', alt: 'Son in white holding a football award' },
  { image: 'lafc-ball', title: 'White and gold', category: 'LAFC', alt: 'Son holding the ball in LAFC’s white kit' },
  { image: 'editorial-blue', title: 'At training', category: 'Korea', alt: 'Son in a Korea warm-up jacket at the edge of the pitch' },
  { image: 'lafc-211', title: 'The away end', category: 'LAFC', alt: 'Son applauding the travelling supporters' },
  { image: 'korea-2022', title: 'Home from Qatar', category: 'Portraits', alt: 'Son in a suit at a reception in South Korea' },
  { image: 'lafc-187', title: 'Under the lights', category: 'LAFC', alt: 'Son looking across the field in LAFC black and gold' },
  { image: 'titan-2018', title: 'Hotspur Way', category: 'Spurs', alt: 'Son with an award above the training pitches at Tottenham' },
  { image: 'lafc-12', title: 'Before kick-off', category: 'Portraits', alt: 'A portrait of Son on the pitch before a match' },
  { image: 'lafc-138', title: 'Holding the line', category: 'LAFC', alt: 'Son watching for a pass at midfield', position: '45% 40%' },
  { image: 'korea-wc2018', title: 'International duty', category: 'Portraits', alt: 'Son smiling in a suit and team tie' },
]

export function photoUrl(image: string) {
  if (image === 'goldenboot') return '/images/son/goldenboot.webp'
  if (image === 'puskas') return '/images/son/puskas.jpeg'
  return '/images/son/son-' + image + (image === 'korea-wc2018' ? '.png' : '.jpg')
}
