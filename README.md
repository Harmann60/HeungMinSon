# Heung-Min Son · 손흥민

[Visit the site](https://heung-min-son.vercel.app/) · [Source](https://github.com/Harmann60/HeungMinSon)

An independent fan portfolio by [Harman](https://github.com/Harmann60). The cover follows one camera celebration through three shirts, from Los Angeles FC to South Korea and Tottenham Hotspur.

## Explore the archive

- Switch shirts on the cover with the arrows or a horizontal swipe. Select the portrait to open the full photograph.
- Browse five career chapters, six match and transfer stories with links to the original reports, and a feature on Son’s fashion label.
- Filter nine illustrated kits and boots. Open a shirt to switch between the front and back.
- Read the photo journal by dragging, swiping or pressing the arrow keys. Switch to the contact sheet for direct access to all 18 photographs. Use Escape to close the viewer.
- Write and remove personal memories in the fanbook. Entries use local storage on the current browser. There is no server, account, public feed or connection to the player.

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
| [src/data/sonData.ts](src/data/sonData.ts) | Chapters, source links, shirt colours, photo captions and categories |
| [src/components/vectors/Portrait.tsx](src/components/vectors/Portrait.tsx) | SVG contours in the original photo coordinates. A replacement photo needs its own contour. |
| [src/components/ui](src/components/ui) | Page geometry, pointer controls and journal styles |
| [src/components/sections](src/components/sections) | Portfolio sections and the local fanbook |
| [src/index.css](src/index.css) | Layout, typography, breakpoints and reduced motion |

## Credits

- [Hamburg portrait by Crofab](https://commons.wikimedia.org/wiki/File:Son_Heung-Min.jpg), 9 November 2011, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The site uses the 960-pixel Wikimedia rendition with responsive framing.
- Other photographs come from the existing project archive. Their rights remain with the respective photographers. Confirm the licence of each image before redistribution.
- [Anton](public/fonts/anton-LICENSE.txt), [DM Sans](public/fonts/dmsans-LICENSE.txt) and [Noto Sans KR](public/fonts/notosanskr-LICENSE.txt) are self-hosted subsets under the SIL Open Font License. The Korean subset covers the player’s name.
- The nickname lettering and kit studies are illustrations. The football stories link to reports from the Bundesliga, Tottenham Hotspur, LAFC, UEFA and FIFA.
- [Code licence](LICENSE) · MIT
