# Archive

Code that is intentionally switched off, kept so it can be restored quickly.

## Case-study pages (`/work/<slug>`) — disabled 2026-07-31

Per-product case-study pages were removed from the site. The product data that fed
them (`build`, `gallery`, `demonstrates`, `roleNote`) is still in `data/products.ts`,
so restoring is just a matter of moving these two files back:

```
archive/work-[slug].page.tsx.bak  →  pages/work/[slug].tsx
archive/CaseStudy.tsx.bak         →  components/case/CaseStudy.tsx
```

Then re-add the "Explore the build" link in `components/home/ProductBlock.tsx`
and the `/work/*` entries in `public/sitemap.xml`.
