# AI Fluency (aifluency.ge)

ქართულენოვანი საგანმანათლებლო საიტი, რომელიც ყველას ასწავლის
ხელოვნური ინტელექტის სწორ, უსაფრთხო და პასუხისმგებლიან გამოყენებას.

## პრინციპები

- ნეიტრალურობა: AI-ხელსაწყოებს სამართლიანად ვადარებთ.
- შიგთავსი ვრცელდება CC BY-SA 4.0 ლიცენზიით.
- ყოველ სტატიას აქვს წყაროები და ბოლო განახლების თარიღი.
- ვიზიტების სტატისტიკა (Google Analytics) მხოლოდ ვიზიტორის თანხმობით.

## ტექნოლოგიები

- [Astro](https://astro.build/) 7, სტატიკური საიტი
- Cloudflare Workers (სტატიკური ასეტები) ჰოსტინგისთვის
- ფონტი: FiraGO (SIL OFL 1.1), ქართულ-ლათინური ქვესიმრავლე `public/fonts/`-ში

## ბრენდი

- **ლოგო:** ქართული „ა“ ცისფერ, მომრგვალებულ კვადრატში, ქარვისფერი წერტილით. ფაილებია
  `public/logo.svg` და `public/favicon.svg`, კომპონენტი `src/components/LogoMark.astro`.
  ასოს კონტური აღებულია DejaVu Sans Bold-იდან.
- **ფერები:**

  | როლი | ფერი | გამოყენება |
  | --- | --- | --- |
  | მთავარი | `#1F5FBF` | ბმულები, ღილაკები, ლოგო |
  | მელანი | `#0F2A4D` | სათაურები, ტექსტი |
  | აქცენტი | `#F2A93B` | მხოლოდ დეტალად და ფონად, ტექსტად არა |
  | ფონი | `#F5F8FC` | გვერდის ფონი |
  | მეორადი | `#5A6578` | მეორადი ტექსტი |

  ფერები CSS ცვლადებადაა გაწერილი `src/styles/global.css`-ში (`--brand-*`).
- **თემა:** ღია და მუქი, გადამრთველით header-ში. არჩევანი ბრაუზერში ინახება, თავიდან კი
  სისტემის პარამეტრს მიჰყვება.
- **ხატულები:** Font Awesome Free (CC BY 4.0), SVG-ებად `src/icons/`-ში. CDN-ს არ ვიყენებთ,
  რომ ვიზიტორების მონაცემები მესამე მხარეს არ გადაეცეს. GitHub-ის ნიშანი აღებულია
  Simple Icons-იდან (CC0 1.0).
- **GitHub-ის ბმული:** მისამართი `src/lib/site.ts`-შია (`SITE.repo`). ჩანს header-ში ხატულად,
  ფუტერში და „პროექტის შესახებ“ გვერდზე.

## SEO და გაზიარება

- **სათაურები და აღწერები:** ძირითადი გვერდებისა `src/lib/site.ts`-შია, სტატიებისა კი მათ frontmatter-ში.
- **გაზიარების სურათები:** თითოეულ გვერდს და სტატიას საკუთარი სურათი აქვს (`/og/<key>.png`, 1200×630).
  ისინი build-ის დროს ავტომატურად იქმნება (`src/pages/og/[key].png.ts`, შაბლონი `src/lib/og-svg.ts`).
- **sitemap:** `/sitemap.xml` (`src/pages/sitemap.xml.ts`), მითითებულია `robots.txt`-ში.
- **სტრუქტურირებული მონაცემები (Schema.org):** მთავარ გვერდზე `WebSite`, სტატიებზე `Article`,
  ლექსიკონში `DefinedTermSet`. 4D ჩარჩოს გვერდზე (`/4d-framework/`) `Article` + `LearningResource`,
  `DefinedTermSet`, `FAQPage` და `BreadcrumbList`, ორიგინალ ჩარჩოზე მითითებით (`isBasedOn`).
  საფუძვლების (`/basics/`), უსაფრთხოების (`/safety/`) და პასუხისმგებლიანი გამოყენების
  (`/responsible-use/`) გვერდებზე იგივე აგებულებაა, წყაროებით (`citation`).
- **AI-ძიება (GEO):** გვერდის თავში მოკლე პასუხი, სექციის პირველ წინადადებაში განმარტება, ცხრილი,
  ხილული FAQ, ავტორები და თარიღები, ციტირების ფორმა. Schema.org-ში მხოლოდ ის წერია, რაც გვერდზეც ჩანს.
- მონახაზები და 404 გვერდი `noindex`-ით არის მონიშნული.

## ანალიტიკა და ქუქი-ფაილები

- Google-ის ტეგი `src/lib/site.ts`-შია (`GOOGLE_TAG_ID`): Tag Manager-ის კონტეინერი (`GTM-...`) ან GA4-ის ID (`G-...`).
- ID-ის შევსების შემდეგ ჩნდება ქუქი-ფაილების ბანერი (`src/components/ConsentBanner.astro`).
  Google-ის სკრიპტი მხოლოდ თანხმობის შემდეგ იტვირთება. უარის შემთხვევაში არ იტვირთება და `_ga` ქუქი-ფაილები იშლება.
- არჩევანი წელიწადში ერთხელ ხელახლა ეკითხება. ფუტერში არის ღილაკი „ქუქი-ფაილების პარამეტრები“.
- სარეკლამო მონაცემებზე თანხმობა (`ad_storage`, `ad_user_data`, `ad_personalization`) ყოველთვის `denied`-ია. Google signals GA-ს პარამეტრებში უნდა იყოს გამორთული.
- კონფიდენციალურობის გვერდი: `src/pages/privacy.astro` (`/privacy/`).

## ლოკალურად გაშვება

საჭიროა Node.js 22.12 ან უფრო ახალი (იხ. `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # აწყობს საიტს dist/-ში
npm run preview  # აჩვენებს აწყობილ საიტს
```

მონახაზები (`draft: true`) ჩანს მხოლოდ `npm run dev`-ში. production build-ში არ შედის.

## სტრუქტურა

```
src/
  content.config.ts        კოლექციების სქემები (სტატიები, ჩეკლისტები, ლექსიკონი)
  content/
    articles/*.md          სტატიები
    checklists/*.md        ჩეკლისტები
    glossary.json          ტერმინთა ლექსიკონი
  layouts/BaseLayout.astro საერთო შაბლონი (header, footer, SEO)
  lib/labels.ts            ქართული წარწერები და თარიღის ფორმატი
  lib/framework-4d.ts      4D ჩარჩოს გვერდის შიგთავსი (რეჟიმები, უნარები, FAQ, წყარო)
  lib/basics.ts            საფუძვლების გვერდის შიგთავსი (ცნებები, FAQ, წყაროები)
  lib/safety.ts            უსაფრთხოების გვერდის შიგთავსი (საფრთხეები, ნაბიჯები, FAQ, წყაროები)
  lib/responsible-use.ts   პასუხისმგებლიანი გამოყენების გვერდის შიგთავსი (პრინციპები, FAQ, წყაროები)
  pages/                   გვერდები: მთავარი, სტატიები, ჩეკლისტები, საფუძვლები, 4D ჩარჩო,
                           უსაფრთხოება, პასუხისმგებლიანი გამოყენება, ლექსიკონი, შესახებ
  styles/global.css        სტილები
public/
  _headers                 Cloudflare-ის უსაფრთხოების ჰედერები
wrangler.jsonc             Cloudflare Workers-ის კონფიგურაცია
```

## სტატიის დამატება

შექმენი ფაილი `src/content/articles/`-ში, მაგალითად `deepfake-amocnoba.md`:

```md
---
title: როგორ ამოვიცნოთ დიპფეიკი
description: ერთწინადადებიანი აღწერა ძიებისა და ბარათისთვის.
pillar: safety                   # basics | safety | responsible-use | practice | framework
updated: 2026-12-01
draft: false
sources:
  - title: წყაროს სახელი
    url: https://example.org/...
---

სტატიის ტექსტი...
```

`draft: false` სტატიას სჭირდება მინიმუმ ერთი წყარო, თორემ build შეცდომას აჩვენებს.

## ჩეკლისტის დამატება

შექმენი ფაილი `src/content/checklists/`-ში. Frontmatter სტატიისას ემთხვევა (`title`, `description`,
`pillar`, `updated`, `draft`, `sources`), ტექსტში კი ყოველი შესამოწმებელი პუნქტი Markdown-ის ამოცანაა:

```md
## სანამ დაწერ

- [ ] ტექსტში არ არის პაროლი ან კოდი.
- [ ] სხვის ინფორმაციას ნებართვის გარეშე არ ვაზიარებ.
```

საიტზე პუნქტები მოსანიშნია (მონიშვნები არსად ინახება), გვერდს კი ამობეჭდვის ღილაკი და
ქაღალდისთვის მორგებული სტილი აქვს. გამოქვეყნებულ ჩეკლისტსაც მინიმუმ ერთი წყარო სჭირდება.

## ლექსიკონში ტერმინის დამატება

დაამატე ჩანაწერი `src/content/glossary.json`-ში:

```json
{
  "id": "deepfake",
  "term": "დიპფეიკი",
  "en": "Deepfake",
  "definition": "მოკლე, მარტივი ახსნა.",
  "note": "არასავალდებულო: შენიშვნა ტერმინის არჩევანზე."
}
```

## გამოქვეყნება (Cloudflare Workers)

საიტი Cloudflare Workers-ის სტატიკურ ასეტებზეა განთავსებული (Worker სახელით `aifluency-ge`,
კონფიგურაცია `wrangler.jsonc`-ში). დომენი `aifluency.ge` Worker-ზე Custom Domain-ადაა მიბმული.

**`main`-ზე ჩამერჯვა საიტს არ ცვლის.** საიტი მხოლოდ ტაგით ქვეყნდება:

```bash
git switch main
git pull
git tag -a v2026.12.01 -m "v2026.12.01"
git push origin v2026.12.01
```

- ტაგის სახელი თარიღია: `vYYYY.MM.DD`. ერთ დღეში მეორე გამოშვებისთვის: `v2026.12.01.2`.
- ტაგის push-ზე GitHub Actions (`.github/workflows/deploy.yml`) ამოწმებს, რომ ტაგი `main`-ზეა,
  ააწყობს საიტს, გაუშვებს `wrangler deploy`-ს და შექმნის GitHub Release-ს ცვლილებების სიით.
- PR-ებისა და ბრენჩების preview-ებს ისევ Workers Builds აწყობს და ბმულს PR-ში აქვეყნებს.
- **უკან დაბრუნება:** Cloudflare-ის dashboard-ში Worker → Deployments → წინა ვერსიაზე Rollback,
  ან `npx wrangler rollback`. შემდეგ შეცდომა `main`-ზე გაასწორე და ახალი ტაგი გამოუშვი.

საჭირო repository secret-ები (Settings → Secrets and variables → Actions):

- `CLOUDFLARE_API_TOKEN`: Cloudflare-ის „Edit Cloudflare Workers“ შაბლონით შექმნილი token,
  შეზღუდული ამ ანგარიშითა და `aifluency.ge` ზონით.
- `CLOUDFLARE_ACCOUNT_ID`: Cloudflare-ის ანგარიშის ID.

## შემდეგი ნაბიჯები

- [ ] `npx astro add mdx`: MDX ინტერაქტიული ქვიზებისთვის
- [ ] Google Search Console-ში საიტის დამატება და `sitemap.xml`-ის გაგზავნა
- [ ] კონფიდენციალურობის დამცველი ანალიტიკა (cookie-ების გარეშე)
- [ ] MVP შიგთავსი: 8–10 სტატია, 30–50 ტერმინი, ჩეკლისტი, გაკვეთილის გეგმა

## წვლილის შეტანა

შესწორებები, ახალი ტერმინები და სტატიები სასურველია. როგორ გააკეთო, იხ. [CONTRIBUTING.md](./CONTRIBUTING.md).

## ლიცენზია

- კოდი: [MIT](./LICENSE)
- შიგთავსი: [CC BY-SA 4.0](./LICENSE-CONTENT.md)
