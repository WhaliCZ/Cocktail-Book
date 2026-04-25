# Cocktail Book

Elegantní multiplatformní aplikace pro správu koktejlů postavená na Expo + React Native + Supabase.

## Tech Stack

- Expo SDK 51 (React Native + TypeScript)
- Expo Router v3
- Supabase (DB + Realtime)
- NativeWind v4
- React Hook Form + Zod
- Zustand + AsyncStorage

## Prerequisites

- Node.js 18+
- npm
- Expo CLI (`npx expo`)
- Supabase účet

## Setup krok za krokem

1. Vytvoř nový projekt v Supabase.
2. Otevři **SQL Editor** a spusť obsah souboru `supabase-schema.sql`.
3. Ve stejném SQL editoru spusť obsah `supabase-seed.sql` (vloží 23 drinků).
4. V Supabase projektu otevři **Settings → API**.
5. Zkopíruj:
   - Project URL
   - anon public key
6. Otevři `lib/supabase.ts` a nahraď:
   - `YOUR_SUPABASE_URL`
   - `YOUR_SUPABASE_ANON_KEY`

## Spuštění aplikace

```bash
npm install
npx expo start
```

## Otevření na telefonu

1. Nainstaluj aplikaci **Expo Go** (iOS / Android).
2. Spusť `npx expo start`.
3. Naskenuj QR kód v terminálu:
   - iOS: přes Camera app
   - Android: přes Expo Go

## Desktop / Web běh

Aplikace běží i na desktopu přes Expo for Web fallback:

```bash
npx expo start --web
```

## Produkční build (EAS)

1. Přihlaš se:
   ```bash
   npx eas login
   ```
2. Inicializuj EAS:
   ```bash
   npx eas build:configure
   ```
3. Spusť build:
   ```bash
   npx eas build --platform ios
   npx eas build --platform android
   ```

## Struktura projektu

- `app/` obrazovky přes Expo Router
- `components/` sdílené UI komponenty
- `store/cocktailStore.ts` Zustand store a filtrace
- `lib/supabase.ts` Supabase klient
- `constants/theme.ts` design systém
- `supabase-schema.sql` schema
- `supabase-seed.sql` seed data
