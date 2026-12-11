# Image folders

Upload photos here so trek pages stay organized.

## Structure

```
images/
  brand/          Logo, team, founder photos
  common/         Shared site graphics (heroes, footer, patterns)
  blogs/          Blog cover images
  treks/
    <trek-slug>/  One folder per trek (matches the URL slug)
      1.*         Hero / main card image
      2.*         Gallery image
      3.*         Gallery image
```

## How to add trek photos

1. Open the trek folder (example: `treks/triund/`).
2. Replace `1`, `2`, and `3` with your photos.
3. Keep the same filenames (`1.jpeg`, `2.jpeg`, `3.jpeg`) **or** update the imports in `src/data/treks.ts` if you change the extension.

Supported extensions: `.jpg`, `.jpeg`, `.webp`, `.png`

## Trek folders

| Folder | Trek page |
|---|---|
| `treks/kareri-lake/` | /treks/kareri-lake |
| `treks/triund/` | /treks/triund |
| `treks/kheerganga/` | /treks/kheerganga |
| `treks/prashar-lake/` | /treks/prashar-lake |
| `treks/yulla-kanda/` | /treks/yulla-kanda |
| `treks/kala-top-dalhousie/` | /treks/kala-top-dalhousie |
| `treks/krol-tibba/` | /treks/krol-tibba |
| `treks/churdhar/` | /treks/churdhar |
| `treks/bir-billing/` | /treks/bir-billing |
| `treks/bijli-mahadev/` | /treks/bijli-mahadev |
| `treks/peej-kullu/` | /treks/peej-kullu |
| `treks/dev-kamrunag/` | /treks/dev-kamrunag |
| `treks/namasi-dhar-chamba/` | /treks/namasi-dhar-chamba |
| `treks/khajjiar/` | /treks/khajjiar |

Folders that still use temporary placeholders are ready for your real uploads — just overwrite `1`, `2`, and `3`.
