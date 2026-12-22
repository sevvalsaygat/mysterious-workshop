# Sırlı Atölye

A corporate website for **Sırlı Atölye**, a ceramics studio that offers pottery workshops and makes handmade pieces. The site content is in Turkish.

> **Note:** Sırlı Atölye is a fictional brand created for this portfolio project. It does not represent a real business, and the forms do not store or send any data.

**Live:** [mysterious-workshop.vercel.app](https://mysterious-workshop.vercel.app)

![Home page: the large "sırlı · atölye" logo with a vase hanging behind the letters](docs/home.webp)

## What this project demonstrates

- **Corporate website:** a multi-page brand site with workshop listings, detail pages with a booking form, a filterable product gallery and a contact form
- **Responsive design:** layouts built for phones, tablets and desktops, with a full-screen mobile menu
- **Performance and SEO:** static rendering, optimized images and fonts, per-page metadata, share images, sitemap and structured data

## Highlights

- **Falling vase, CSS only.** On the home page a vase hangs behind the logo. As you scroll it falls, straightens up and lands in the empty spot on the shelf in the hero photo, and its shadow appears. It is built with scroll-driven animations (`view-timeline`), `position: sticky` and registered custom properties (`@property`) that smooth the movement. There is no JavaScript. Browsers without support and users who prefer reduced motion see the vase resting behind the logo.
- **Collection filter without JavaScript.** The category filter is a group of radio buttons; CSS `:has()` shows and hides the products.
- **Mobile menu with the Popover API.** Escape, focus and the top layer are handled by the browser. The only script closes the menu after a link is clicked.
- **Forms with Server Actions.** The booking and contact forms are validated on the server, keep their values on error and move focus to the first invalid field.
- **Automatic group dates.** Each workshop shows its next three groups, calculated from the calendar and cached for a day, so the pages stay static.
- **Opening status.** The footer and the contact page show whether the studio is open right now, calculated in the Istanbul time zone. The space is reserved in the static HTML, so the layout does not shift.
- **Subset fonts.** Fraunces and Manrope are served from the project with only the characters the site uses: about 88 KB for both variable fonts.
- **SEO.** Per-page titles and descriptions, canonical URLs, Open Graph and Twitter images, site icons, `sitemap.xml`, `robots.txt` and LocalBusiness JSON-LD with opening hours.

![The vase landed on the shelf between four other vases](docs/home-vase.webp)

## Lighthouse

Measured on the live site with Lighthouse 13.9 (December 2026):

| Page            | Performance (mobile / desktop) | Accessibility | Best practices | SEO |
| --------------- | ------------------------------ | ------------- | -------------- | --- |
| Home            | 98–100 / 100                   | 100           | 100            | 100 |
| Workshops       | 98 / 100                       | 100           | 100            | 100 |
| Workshop detail | 100 / 100                      | 100           | 100            | 100 |
| Collection      | 98 / 100                       | 100           | 100            | 100 |
| About           | 99 / 100                       | 100           | 100            | 100 |
| Contact         | 99 / 100                       | 100           | 100            | 100 |

Cumulative Layout Shift is 0 on every page.

## Pages

| Page            | Route               | Content                                                                           |
| --------------- | ------------------- | --------------------------------------------------------------------------------- |
| Home            | `/`                 | Hero with the falling vase, introduction, workshops, products, studio             |
| Workshops       | `/workshops`        | All workshops: wheel throwing, hand building, glazing, kids; how it works and FAQ |
| Workshop detail | `/workshops/[slug]` | Level, duration, schedule, price, weekly program and a booking form               |
| Collection      | `/collection`       | Product gallery with a category filter and an "ask about this" link               |
| About           | `/about`            | Story, how we work and photos from the studio                                     |
| Contact         | `/contact`          | Contact form, address, today's status and weekly opening hours                    |
| Not found       | any unknown route   | A custom 404 page                                                                 |

<table>
  <tr>
    <td><img src="docs/workshop-detail.webp" alt="Workshop detail page: course name, information strip and a photo of a pottery wheel"></td>
    <td><img src="docs/booking-form.webp" alt="Weekly program next to the booking form with group dates"></td>
  </tr>
</table>

![Collection page: category filter and product cards](docs/collection.webp)

![The site on a phone: home, workshops, collection and contact](docs/mobile.webp)

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components)
- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com) and CSS Modules
- Server Actions for forms
- ESLint, Prettier, husky, lint-staged and commitlint
- Deployed on [Vercel](https://vercel.com)

The only runtime dependency besides Next.js and React is `classnames`.

## Getting started

Requirements: **Node.js 26** and **npm**.

```bash
git clone https://github.com/sevvalsaygat/mysterious-workshop.git
cd mysterious-workshop
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command            | Description                                     |
| ------------------ | ----------------------------------------------- |
| `npm run dev`      | Start the development server                    |
| `npm run build`    | Create a production build                       |
| `npm run start`    | Serve the production build                      |
| `npm run lint`     | Lint the project with ESLint                    |
| `npm run ts:check` | Generate route types and type-check the project |
| `npm run format`   | Format the project with Prettier                |

## Project structure

```text
app/          Routes, metadata, icons, sitemap and robots
components/   Shared UI components (Button, Form, Layout, PageIntro…)
containers/   Page-specific sections (Home, Workshops, Collection, About, Contact)
constants/    Site details, navigation and opening hours
data/         Typed content (workshops, products, FAQ)
actions/      Server Actions for the booking and contact forms
lib/          Helpers (fonts, formatting, group dates, opening status, validation)
types/        Shared TypeScript types
assets/       Subset font files and their licenses
public/       Images
docs/         Screenshots for this README
```

## Workflow

- **Branches:** GitHub Flow. Every change goes through a pull request and is merged into `main` with squash and merge.
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org), enforced by commitlint.
- **Git hooks:**
  - pre-commit formats and lints staged files
  - pre-push runs lint and type checks

## Credits

### Photos

All photos are from [Unsplash](https://unsplash.com) and used under the [Unsplash License](https://unsplash.com/license). They were cropped and given a slightly warmer tone.

| Image                              | Photographer                                                    |
| ---------------------------------- | --------------------------------------------------------------- |
| Studio table (home)                | [Taylor Heery](https://unsplash.com/photos/ZSgWcW70cTs)         |
| Pottery wheel (Wheel Throwing)     | [Lisa Forkner](https://unsplash.com/photos/FufzU7_nuU0)         |
| Hand-built plates (Hand Building)  | [Callum Shaw](https://unsplash.com/photos/Vrztewqmi4Q)          |
| Glazed mugs (Glazing)              | [Katja Vogt](https://unsplash.com/photos/CipURjPCXOo)           |
| Bowls and figures (Kids' Workshop) | [Ionela Mat](https://unsplash.com/photos/OS-ebcAT9R4)           |
| Kiln day (home, About)             | [Viviane Okubo](https://unsplash.com/photos/2ZnkIsutb4g)        |
| Bowls waiting to be glazed (About) | [lei qian](https://unsplash.com/photos/HxKtKdYZnNc)             |
| Studio with vases (About)          | [Cuong Duyen Ceramics](https://unsplash.com/photos/xuDDhj2RA6s) |
| Toprak Kase                        | [Magdalena Raczka](https://unsplash.com/photos/BU25z-gf4N4)     |
| Sabah Kupası                       | [Annie Spratt](https://unsplash.com/photos/n42ogaQn32o)         |
| Zeytin Tabağı                      | [Lynnsey Schneider](https://unsplash.com/photos/pP1hJErzGBw)    |
| Kum Vazo                           | [Jocelyn Morales](https://unsplash.com/photos/giRMqme_f-Q)      |
| Derin Kase                         | [Tom Crew](https://unsplash.com/photos/YA2E3d7a9Wo)             |
| Kahve Fincanı                      | [cafeconcetto](https://unsplash.com/photos/4fXPCj0_828)         |
| Servis Tabağı                      | [Meghna R](https://unsplash.com/photos/YmEoHKxhOqg)             |
| Dal Vazo                           | [Kasia Sikorska](https://unsplash.com/photos/71EoX-X3LNU)       |

The hero image of the home page (the shelf of vases, the falling vase and its shadow) was generated with AI (ElevenLabs, Seedream 5 Pro).

### Fonts

[Fraunces](https://github.com/undercasetype/Fraunces) and [Manrope](https://github.com/sharanda/manrope), both under the [SIL Open Font License](https://openfontlicense.org). The license files are in [`assets/fonts`](assets/fonts).
