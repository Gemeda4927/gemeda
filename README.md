<div align="center">

# Gemeda Tamiru, portfolio

Source code of my personal site. It shows the apps I build, where I have worked, and how to reach me.

<a href="https://gemedatam.com"><img src="https://img.shields.io/badge/Open_the_site-gemedatam.com-15803d?style=for-the-badge&labelColor=0f172a" alt="Open gemedatam.com"/></a>

<img src="https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16"/>
<img src="https://img.shields.io/badge/React_19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19"/>
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"/>

<br/>

<img src="docs/home.webp" width="100%" alt="Home page with the work log"/>

</div>

## <img src="https://api.iconify.design/lucide/layout-dashboard.svg?color=%2316a34a" width="22" align="top" alt=""/>&nbsp; What is on the site

| Section | What it shows |
| :-- | :-- |
| **Work log** | Real events, newest first: releases, lessons and certificates |
| **What I do** | Mobile, backend and web work, with real code from one of my APIs |
| **Work** | 11 apps and sites with a mobile and web filter, led by Biibbee and Garmadu |
| **Process** | How an idea becomes a release |
| **About** | Experience, education and a signed recommendation |
| **Certificates** | A page for each of the 11 certificates |
| **Contact** | A form that sends to my inbox, plus direct links |

<table>
<tr>
<td width="50%"><img src="docs/work.webp" alt="Work section"/></td>
<td width="50%"><img src="docs/dark.webp" alt="Dark theme"/></td>
</tr>
</table>

## <img src="https://api.iconify.design/lucide/gauge.svg?color=%23ea580c" width="22" align="top" alt=""/>&nbsp; How it is built

- The whole site is exported as static files, so it runs on any web host.
- Light and dark themes, and a command menu on Ctrl + K.
- Fonts are served from the site itself, with no request to Google Fonts.
- Images are small WebP files.
- It includes a sitemap, a share image and structured data for search engines.
- It works by keyboard and respects the reduced motion setting.

## <img src="https://api.iconify.design/lucide/terminal.svg?color=%23475569" width="22" align="top" alt=""/>&nbsp; Run it on your computer

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/Gemeda4927/gemeda.git
cd gemeda
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Starts the site and reloads when you edit |
| `npm run typecheck` | Checks the TypeScript types |
| `npm run build` | Writes the finished site to `out/` |

To publish, upload everything inside `out/` to the web root of your host, including the hidden `.htaccess` file.

## <img src="https://api.iconify.design/lucide/pencil.svg?color=%232563eb" width="22" align="top" alt=""/>&nbsp; Change the content

| To change | Edit |
| :-- | :-- |
| Work log, projects, experience, links, email | `lib/data.ts` |
| Colors and fonts | The tokens at the top of `app/globals.css` |
| Certificates | `lib/certificates.ts`, with images in `public/certificates` |
| Resume | Replace `public/Gemeda Tamiru.pdf`, keeping the same name |
| Contact form account | The EmailJS IDs in `components/Contact.tsx` |

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%23ca8a04" width="22" align="top" alt=""/>&nbsp; Folders

```text
app/          pages, layout, sitemap and robots
components/   one file for each section
lib/          all the text, links and certificates
public/       images, certificates and resume
docs/         screenshots for this README
```

## <img src="https://api.iconify.design/lucide/mail.svg?color=%23dc2626" width="22" align="top" alt=""/>&nbsp; Contact

I am a software engineer in Addis Ababa, open to full-time and freelance work in Flutter and full-stack development.

<a href="mailto:gemedatam@gmail.com"><img src="https://img.shields.io/badge/Email-DC2626?style=flat-square&logo=gmail&logoColor=white" alt="Email"/></a>
<a href="https://www.linkedin.com/in/gemeda-tamiru-003411291/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
<a href="https://t.me/Abbaabiyyaa2"><img src="https://img.shields.io/badge/Telegram-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram"/></a>
<a href="https://github.com/Gemeda4927"><img src="https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub"/></a>
