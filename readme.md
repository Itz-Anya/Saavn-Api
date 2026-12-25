<div align="center">

<img src="public/images/logo.png" alt="Saavn API logo" width="140" />

# Saavn API

**Unofficial JioSaavn REST API for songs, albums, artists, playlists and search**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Itz-Anya/Saavn-Api)
[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Itz-Anya/Saavn-Api)

</div>

## Features

- Search songs, albums, artists and playlists
- Download links and rich metadata
- Interactive playground and docs
- Light and dark themes
- Vercel and Cloudflare Workers support

## Run Locally

```bash
git clone https://github.com/Itz-Anya/Saavn-Api.git
cd Saavn-Api
npm install
npm run dev
```

## Deploy

### Vercel

Use the button above, or import the repository in Vercel.

### Cloudflare Workers

Use the button above, or run:

```bash
npx wrangler login
npm run deploy
```

## Endpoints

| Path | Params |
| --- | --- |
| `/api/search` | `query` |
| `/api/search/{songs,albums,artists,playlists}` | `query`, `page`, `limit` |
| `/api/songs` | `ids` or `link` |
| `/api/songs/:id` | |
| `/api/songs/:id/suggestions` | `limit` |
| `/api/albums` | `id` or `link` |
| `/api/artists` | `id` or `link`, `page`, `songCount`, `albumCount`, `sortBy`, `sortOrder` |
| `/api/artists/:id` | |
| `/api/artists/:id/{songs,albums}` | `page`, `sortBy`, `sortOrder` |
| `/api/playlists` | `id` or `link`, `page`, `limit` |

## Creators

<table align="center">
  <tr>
    <td align="center" width="360">
      <img src="https://random-images-anya.vercel.app/bm" alt="" width="340" /><br />
      <img src="https://itz-murali-images.vercel.app/murali" alt="Murali" width="120" /><br />
      <b>Murali</b><br />
      Senior Developer<br />
      <a href="https://github.com/Itz-Murali">@Itz-Murali</a>
    </td>
    <td align="center" width="360">
      <img src="https://random-images-anya.vercel.app/ba" alt="" width="340" /><br />
      <img src="https://random-images-anya.vercel.app/anya" alt="Anya" width="120" /><br />
      <b>Anya</b><br />
      Junior Developer<br />
      <a href="https://github.com/Itz-Anya">@Itz-Anya</a>
    </td>
  </tr>
</table>

## Credits

Data belongs to [JioSaavn](https://www.jiosaavn.com) and its rights holders. Based on [sumitkolhe/jiosaavn-api](https://github.com/sumitkolhe/jiosaavn-api).

This project is open source and not affiliated with or endorsed by JioSaavn.
