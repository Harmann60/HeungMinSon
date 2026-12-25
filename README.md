# Heung-Min Son · 손흥민

[Visit the site](https://heung-min-son.vercel.app/) · [Source](https://github.com/Harmann60/HeungMinSon)

An independent fan portfolio by [Harman](https://github.com/Harmann60). The cover follows one camera celebration through three shirts, from Los Angeles FC to South Korea and Tottenham Hotspur.

## Explore the archive

- Switch shirts on the cover with the arrows or a horizontal swipe. Select the portrait to open the full photograph.
- Follow Son through Hamburg, Leverkusen, Tottenham, Los Angeles and South Korea. Each chapter pairs a photograph with match and goal totals for the named competition or season.
- Open any of seven illustrated stories, from the 2018 World Cup in Kazan to the move to LAFC. Swipe or use the arrow keys to move between stories and follow the report links for more detail.
- Filter 33 photographs by Bundesliga, Spurs, LAFC, Korea or Portraits. Select a photograph for a full-screen view, or switch to the page-turning journal. Press Escape to close the viewer.
- Find Son’s fashion label under **Off the pitch** and photographer information under **Photo credits** in the footer.

The site is a static React frontend. All photographs and fonts are served locally. It has no account system, database or submission forms.

This is a fan project. It is unaffiliated with Son Heung-min, his clubs and the Korea Football Association.

## Local development

Use Node.js 22 and npm. No credentials or environment variables are required.

```sh
git clone https://github.com/Harmann60/HeungMinSon.git
cd HeungMinSon
npm ci
npm run dev
```

Run `npm run build` to type-check the React components and generate the static site in `dist/`. Run `npm run preview` to check the production build locally. The site expects to be served at the domain root.

## Editing

| Location | Purpose |
| --- | --- |
| [src/data/sonData.ts](src/data/sonData.ts) | Chapters, records, source links, photo captions and categories |
| [src/data/photoCredits.ts](src/data/photoCredits.ts) | Photographer attributions, file pages and licences |
| [src/components/vectors/Portrait.tsx](src/components/vectors/Portrait.tsx) | SVG contours in the original photo coordinates. A replacement photo needs its own contour. |
| [src/components/ui](src/components/ui) | Page geometry, pointer controls and journal styles |
| [src/components/sections](src/components/sections) | Cover, career timeline, match stories, fashion feature and gallery |
| [src/index.css](src/index.css) | Layout, typography, breakpoints and reduced motion |

## Credits

- [Wikimedia Commons photo credits](src/data/photoCredits.ts) lists the original file pages, photographers and licences for the Hamburg portrait and 22 additional photographs. These are Wikimedia renditions with responsive framing. The same information is available from the site footer.
- Other photographs come from the existing project archive. Their rights remain with the respective photographers. Confirm the licence of each image before redistribution.
- [Anton](public/fonts/anton-LICENSE.txt), [DM Sans](public/fonts/dmsans-LICENSE.txt) and [Noto Sans KR](public/fonts/notosanskr-LICENSE.txt) are self-hosted subsets under the SIL Open Font License. The Korean subset covers the player’s name.
- The illustrated nickname lettering was drawn for this tribute. Sources for the stories and records include the Bundesliga, Premier League, Tottenham Hotspur, LAFC, FIFA, UEFA and FBref.
- [Code licence](LICENSE) · MIT
