[![The No. 7 Archive — Heung-Min Son making his camera celebration in LAFC colours](docs/cover.svg)](https://heung-min-son.vercel.app/)

<h1 align="center">Heung-Min Son · 손흥민</h1>

<p align="center">
  <strong><a href="https://heung-min-son.vercel.app/">Live site</a></strong> &nbsp; · &nbsp;
  <a href="#run-locally">Run locally</a> &nbsp; · &nbsp;
  <a href="#edit-the-archive">Editing guide</a>
</p>

The archive opens with Son’s camera celebration. Swipe between his LAFC, South Korea and Tottenham Hotspur portraits, then select one to see the full photograph.

## Inside the archive

<p align="center">
  <a href="https://commons.wikimedia.org/wiki/File:LG%EC%A0%84%EC%9E%90,_%EB%8F%85%EC%9D%BC_%ED%94%84%EB%A1%9C%EC%B6%95%EA%B5%AC%ED%8C%80_%E2%80%98%EB%A0%88%EB%B2%84%EC%BF%A0%EC%A0%A0%E2%80%99_%EA%B3%B5%EC%8B%9D_%ED%9B%84%EC%9B%90_(2).jpg"><img src="public/images/son/son-leverkusen-unveiling.jpg" width="32%" alt="Son holding a Leverkusen shirt at the BayArena — LG전자, CC BY 2.0"></a>
  <a href="https://commons.wikimedia.org/wiki/File:Futebol_ol%C3%ADmpico_de_Coreia_do_Sul_e_M%C3%A9xico_no_Man%C3%A9_Garrincha_1036711-10082016-_dsc0366_1.jpg"><img src="public/images/son/son-brasilia.jpg" width="32%" alt="Korean supporters embracing Son in Brasília — Gustavo Gomes/Agência Brasil, CC BY 3.0 br"></a>
  <a href="https://commons.wikimedia.org/wiki/File:Agustin_Ojeda_Son_Heung-min_NYCFC_v_LAFC_17_October_2026-123.jpg"><img src="public/images/son/son-new-york.jpg" width="32%" alt="Son chasing the ball for LAFC in New York — Bryan Berlin, CC BY-SA 4.0"></a>
</p>

- **Career** follows Son through Hamburg, Leverkusen, Tottenham, LAFC and South Korea. Each chapter pairs a photograph with the match and goal totals for a specific competition.
- **News** links directly to dated reports from the club, the Korean FA and the press. The visible review date applies to the manually maintained snapshot.
- **Moments** tells seven stories, from the stoppage-time goal in Kazan to the Europa League trophy lift in Bilbao. Follow the links to the original reports.
- **Off the pitch** looks at the story behind Son’s fashion label, NOS7.
- **Gallery** brings together 33 photographs in a filterable grid and a page-turning journal. Open a photo, then swipe or use the arrow keys to browse. Press `Esc` to close it.

## Run locally

This static frontend uses **React 19**, **TypeScript** and **Vite**. Photos, fonts and football records ship with the site. Use Node.js 22 or 24 with npm. No API keys or database are required.

```sh
git clone https://github.com/Harmann60/HeungMinSon.git
cd HeungMinSon
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173).

### Production build

```sh
npm run build
npm run preview
```

The build type-checks the project and writes the site to `dist/`. Deploy that directory at the domain root so the image and font paths resolve.

## Edit the archive

| To change | Start here |
| --- | --- |
| Records, news, match stories, captions and filters | [sonData.ts](src/data/sonData.ts) |
| Photographs and credits | [Image directory](public/images/son) and [photoCredits.ts](src/data/photoCredits.ts) |
| Cover portraits and lettering | [Portrait.tsx](src/components/vectors/Portrait.tsx) and [SonVectors.tsx](src/components/vectors/SonVectors.tsx) |
| Page turns, dragging and keyboard controls | [Journal carousel](src/components/ui/journal-spread-carousel.tsx) and [journal styles](src/components/ui/journal.css) |
| Layouts and reduced motion | [Section components](src/components/sections) and [index.css](src/index.css) |

<details>
<summary><strong>Add a gallery photo</strong></summary>

1. Add a JPEG to `public/images/son/`. For a file named `son-training.jpg`, use `training` as the image key.
2. Add an entry to `photos` in `sonData.ts` with the image key, a title, descriptive alt text and a category from `galleryFilters` other than `All`.
3. Record the photographer, source and licence in `photoCredits.ts`. Check the crop in both the grid and the journal. The optional `position` field sets the CSS object position.

</details>

<details>
<summary><strong>Replace a cover portrait</strong></summary>

Each cutout uses an SVG path drawn in the original photograph’s coordinates. Update the image dimensions, top offset, contour and frame height in `Portrait.tsx`. Check the alignment against the SON lettering on wide and narrow screens.

The [README cover](docs/cover.svg) is a separate static version of the LAFC artwork.

</details>

## Credits and licence

This fan project is unaffiliated with Son Heung-min, his clubs and the Korea Football Association.

- **Code** is available under the [MIT licence](LICENSE).
- **Photography** belongs to the respective rights holders. The [credits file](src/data/photoCredits.ts) and site footer list the authors, sources and licences for 23 Wikimedia Commons photographs. The three photographs above link to their original files. Check permissions for other images separately before reuse.
- **Fonts** are self-hosted subsets of [Anton](public/fonts/anton-LICENSE.txt), [DM Sans](public/fonts/dmsans-LICENSE.txt) and [Noto Sans KR](public/fonts/notosanskr-LICENSE.txt) under the SIL Open Font License.
