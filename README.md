# AIMIX

**Where AI Music Comes Alive.**

AIMIX is a GitHub-ready frontend prototype for a worldwide music discovery and streaming platform focused on independent creators using approved AI music generators and AI-assisted production tools.

## Features in this prototype

- Responsive dark-mode music discovery interface
- Featured releases, trending tracks, genres, playlists, and creator profiles
- Search across demo tracks and artists
- Interactive demo player with play/pause, next/previous, seek, shuffle, repeat, and volume controls
- Like tracks and save tracks to a personal library
- Creator Studio with editable artist profile and release-upload form
- AI creation credits and rights declaration fields
- Creator plan comparison with clearly marked illustrative prices
- Demo content clearly identified as sample content

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build for production

```bash
npm run build
npm run preview
```

## Publish with GitHub Pages

This is a Vite app. You can publish the built `dist` folder using GitHub Pages with GitHub Actions or another static hosting provider. The project currently has no server-side backend.

## Important prototype limitations

This repository is a frontend MVP, not a fully operational streaming business.

Before accepting public uploads or launching commercially, add:
- Secure authentication and account management
- Private object storage for uploaded audio and artwork
- Audio transcoding, streaming delivery, and CDN
- Database-backed artists, releases, playlists, and analytics
- Moderation, copyright complaint/takedown, and appeals workflows
- Payment processing for creator subscriptions
- Advertising provider integration
- Jurisdiction-specific privacy, consumer, copyright, and music licensing review

The included catalog and artwork are illustrative demo content. The player controls demonstrate the experience; no licensed commercial music catalog is included. The upload form is a frontend demonstration and does not transmit or publish files.

Do not represent a creator's AI tool subscription as proof of distribution rights. Require creators to review the applicable generator terms and confirm all necessary permissions before any real publication workflow.
