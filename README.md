# CloudTail Lite

A free **web hosting website template** built with **Tailwind CSS v4**. Nine HTML pages for a hosting company: home page, hosting plans, domains, blog, about, contact and login. No build step is needed to use it: open `index.html` in a browser.

**[Live demo](https://powerphp-net.github.io/cloudtail-lite/)**

![CloudTail Lite home page](screenshot.jpg)

CloudTail Lite is the free edition of [CloudTail](https://powerphp.net/products/cloudtail-tailwind-web-hosting-template), a Tailwind CSS hosting website template by [PowerPHP](https://powerphp.net).

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Linux hosting plans | `linux-hosting.html` |
| WordPress hosting plans | `wordpress-hosting.html` |
| Domains | `domain.html` |
| About us | `about-us.html` |
| Blog | `blog.html` |
| Blog post | `blog-single.html` |
| Contact us | `contact-us.html` |
| Login | `login.html` |

## Use it

1. Download or clone this repository.
2. Open `index.html` in a browser, or serve the folder with any static web server.
3. Change the text, prices and images to your own.

The compiled stylesheet `assets/css/output.css` is included, so the pages work as they are.

## Change the styles

The Tailwind source is `assets/css/input.css`.

```bash
npm install
npm run watch   # rebuild while you edit
npm run build   # minified build
```

## What it uses

- [Tailwind CSS v4](https://tailwindcss.com) with [FlyonUI](https://flyonui.com)
- [Alpine.js](https://alpinejs.dev), [Swiper](https://swiperjs.com), [PACE](https://github.com/CodeByZach/pace), jQuery
- Icons: [UIcons by Flaticon](https://www.flaticon.com/uicons)
- Fonts: Plus Jakarta Sans (bundled, SIL Open Font License) and Clash Display (loaded from [Fontshare](https://www.fontshare.com/fonts/clash-display))

## Lite and full edition

| | CloudTail Lite | CloudTail |
|---|---|---|
| Price | Free | Paid |
| Pages | 9 | 50+ |
| Home page designs | 1 | 8 |
| Service pages | Linux and WordPress hosting | Plus WooCommerce hosting and domain search |
| Client dashboard designs | No | 3 |
| Support and updates | No | Yes |

Get the full template: [CloudTail on PowerPHP](https://powerphp.net/products/cloudtail-tailwind-web-hosting-template)

## Licence

The template code is released under the [MIT licence](LICENSE). Third-party libraries, icons and fonts keep their own licences.
