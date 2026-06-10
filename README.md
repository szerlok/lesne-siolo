# Leśne Sioło — strona inwestycji

Wizytówka kameralnego osiedla 10 domów jednorodzinnych w Czeszowie pod Wrocławiem. Strona zbudowana w Next.js 16 (App Router) + TypeScript + Tailwind CSS 4, gotowa do deployu na Vercelu.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- Fonty: Cormorant Garamond (display), Inter (body), Dancing Script (logo) — przez `next/font/google`
- Wszystkie ilustracje to inline SVG (zero zależności od zewnętrznych assetów graficznych)

## Struktura

```
src/
├─ app/
│  ├─ layout.tsx            # globalny layout, fonty, SEO
│  ├─ page.tsx              # strona główna z sekcjami
│  ├─ globals.css           # paleta, klasy pomocnicze
│  ├─ sitemap.ts / robots.ts
│  ├─ api/contact/route.ts  # endpoint formularza kontaktowego
│  ├─ domy/[id]/page.tsx    # szczegóły pojedynczego domu (10 sztuk)
│  └─ polityka-prywatnosci/page.tsx
├─ components/
│  ├─ sections/             # Hero, Features, About, Houses, Gallery, Location, CTA, ContactForm
│  ├─ Navbar.tsx / Footer.tsx
│  ├─ HouseCard.tsx
│  ├─ HouseIllustration.tsx / HeroIllustration.tsx / GalleryIllustration.tsx / LocationMap.tsx
│  ├─ Logo.tsx
│  └─ Icons.tsx
└─ data/houses.ts           # dane 10 domów (zmieniaj tu numery, m², pokoje, statusy)
```

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Strona dostępna pod `http://localhost:3000`.

> Repo zawiera `.npmrc` z `min-release-age=3` (chroni przed świeżymi paczkami w razie ataków supply-chain). Globalnie również zalecane: `npm config set min-release-age=3 --location=user`.

## Build produkcyjny

```bash
npm run build
npm run start
```

## Edycja domów

Wszystkie dane domów (powierzchnia, działka, pokoje, opis, statusy "dostępny / rezerwacja / sprzedany") trzymamy w `src/data/houses.ts`. Po zmianie pliku karty na stronie głównej oraz podstrony `/domy/[id]` aktualizują się automatycznie.

## Formularz kontaktowy

Formularz wysyła JSON-em do `POST /api/contact`. Aktualnie endpoint loguje dane do konsoli (placeholder). Aby podpiąć realnego dostawcę e-mail (np. Resend, Postmark, SMTP), edytuj `src/app/api/contact/route.ts` — wystarczy odczytać zmienne środowiskowe z Vercela (np. `RESEND_API_KEY`) i wykonać `fetch` do API dostawcy.

## Deploy na Vercel

1. Wrzuć projekt do repo (GitHub / GitLab / Bitbucket).
2. Na [vercel.com](https://vercel.com) wybierz **New Project → Import** i wskaż repo.
3. Framework Preset wykryje się automatycznie (`Next.js`). Build/install nie wymagają modyfikacji.
4. Po dodaniu domeny (np. `lesnesiolo.pl`) podmień `metadataBase` w `src/app/layout.tsx` oraz `BASE` w `src/app/sitemap.ts`, jeśli używasz innego adresu niż domyślny.
5. (Opcjonalnie) dodaj zmienne środowiskowe dla integracji e-mail w Project Settings → Environment Variables.

## TODO przy wdrożeniu

- [ ] Podmień placeholder telefonu (`+48 123 456 789`) i e-maila (`kontakt@lesnesiolo.pl`) w `Footer.tsx`.
- [ ] Wstaw realne dane / wizualizacje domów do `data/houses.ts` (lub podmień SVG na zdjęcia w `public/`).
- [ ] Skonfiguruj wysyłkę maili w `app/api/contact/route.ts`.
- [ ] Dodaj favicon i `og-image.jpg` w katalogu `public/` jeśli chcesz lepszy preview w social mediach.
