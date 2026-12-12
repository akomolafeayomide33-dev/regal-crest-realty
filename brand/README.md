# Official Regal Crest Realty Logo Assets

Place the official Regal Crest Realty logo files in this directory:

- `regal-crest-logo-light.svg` (or `.png`) — light version for Midnight Navy / dark backgrounds
- `regal-crest-logo-dark.svg` (or `.png`) — dark version for White / Warm Ivory backgrounds

Then open `src/config/siteConfig.ts` and set:

```ts
brand: {
  hasOfficialLogo: true,
  logoLightSrc: "/brand/regal-crest-logo-light.svg",
  logoDarkSrc: "/brand/regal-crest-logo-dark.svg",
  logoAlt: "Regal Crest Realty",
}
```

The official logo will automatically replace the temporary typographic wordmark across the header, mobile drawer, and footer while preserving its original proportions.
