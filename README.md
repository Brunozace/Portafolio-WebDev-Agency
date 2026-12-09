# Bruno Sanchez’s web development portfolio

A responsive React and TypeScript portfolio based on the supplied Google Stitch layout. Vite builds static HTML, JavaScript, CSS, self-hosted fonts and local WebP screenshots. Section links and native project dialogs work under a GitHub Pages repository path.

## Local development

Use Node.js 24 and run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the address printed by Vite, including `/Portafolio-WebDev-Agency/`. To check types, compile the site and inspect the production output, run the following commands.

```sh
npm run typecheck
npm run build
npm run preview
```

## GitHub Pages

In repository **Settings → Pages → Build and deployment**, select **GitHub Actions**. The workflow in `.github/workflows/pages.yml` builds and deploys the `dist` directory on pushes to `main`. After enabling Pages you can also run **Deploy portfolio to Pages** from the Actions tab. The expected public address is https://brunozace.github.io/Portafolio-WebDev-Agency/.

## Contact and identity

Edit `src/config/site.ts` to change the public email, business name, GitHub profile, LinkedIn profile or WhatsApp link. Leave optional URLs empty to hide their links. The form uses the visitor’s default email application. The visitor reviews the draft and sends it. The direct email address also appears beside the form.

The configured public URL sets the Vite asset base, canonical URL, social metadata and sitemap. If you connect a custom domain in GitHub Pages, also set its full HTTPS URL in the site configuration and rebuild. The sharing image is `public/social.png`.

## Adding work

1. Store optimized, authorized screenshots in `src/assets/projects/`. Include a desktop image and a phone image. Use fictional or anonymized branding for unsolicited concepts unless the owner permits publication.
2. Import the images in `src/data/projects.ts`. Add or update the project entry with its title, industry, classification, description, challenge and solution. For each image, supply its URL, intrinsic width and height, and descriptive alt text. For multiple image widths, supply a responsive `srcSet`.
3. Set the display order and enable `featured`. Add a live link, technologies or additional screenshots if applicable. The gallery checks for the required text and both images. It sorts eligible entries, alternates their layouts and uses the first eligible project in the hero.
4. Run the build and inspect the project dialog, images and links at phone and desktop widths.

Clases Ramos de Negocios uses desktop and phone captures of the supplied live client website. Pitlane Detail Studio is an anonymized automotive detailing concept captured from the supplied design. Its previews feature the service directory because the original photo links were unavailable. Verde Litoral is an anonymized landscaping concept featuring the supplied Spanish-language service-area checker and quote form. The three remaining concept categories are unpublished entries awaiting assets and final copy. Service descriptions and optional prices live in `src/data/services.ts`.

## Optional assets and profiles

To display the About portrait, upload your photo to `src/assets/perfillinkdn.jpg` (exact lowercase filename) and rebuild. The image keeps its original proportions. LinkedIn, WhatsApp and a custom domain can be configured independently. The portfolio already supports email inquiries with the supplied address.
