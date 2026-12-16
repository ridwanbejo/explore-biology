# Learn Cellular Biology with interactive 3D media: The Cell Explorers (React Three Fiber)

A gallery of interactive 3D biology explorers. The landing page lists every explorer (sub-app)
with search and filters; opening one loads its 3D model. All models are procedural R3F assets
(geometry generated in code, no texture or model downloads), and every explanation links to its sources.

```bash
npm install
npm run dev
```

## Explorers

| Route | Explorer | Structures |
| --- | --- | --- |
| `#/apps/human-cell` | The Human Cell: a generalised human cell (OpenStax "Prototypical Human Cell") | 19 |
| `#/apps/plant-cell` | The Plant Cell: a generalised plant cell (Wikipedia's *Plant cell* diagram) | 22 |
| `#/apps/leaf-tissue` | Leaf Tissue: a leaf cross-section (Wikipedia's *Epidermis (botany)* diagram) | 13 |
| `#/apps/euglena` | *Euglena*: a euglenid flagellate (Wikipedia's euglenid body-plan diagram) | 24 |
| `#/apps/amoeba` | *Amoeba*: an amoeboid protist (labelled amoeba diagram, one frozen pose) | 7 |
| `#/apps/paramecium` | *Paramecium*: a ciliate, modelled on *P. caudatum* (labelled anatomy diagram) | 12 |

### Landing page (`#/`)
- **Search** matches titles, organisms, summaries, topics and the names of every structure,
  so "flagellum" or "mitochondria" finds the right explorers. Cards show which structures matched.
- **Filters:** group (Animal cells / Plant cells & tissues / Protists) and topics (multi-select; an explorer must have all selected topics).
- Each sub-app is code-split and only downloaded when opened.

### Inside an explorer
- Hover or click a structure (or pick it from the legend): the camera flies to it and the info panel explains it.
- Every part shows **What it does**, a **Did you know?** fact with its own source link, and a **Sources** list.
- **Cutaway** slices the model so you can see inside; **Isolate** fades everything except the selection (faded parts
  stop catching clicks, so you can reach parts that are inside others, such as the axoneme in the flagellum).
- **Export (.glb)** downloads the selected part or the whole model.
- **Pan:** the pad at the bottom right has a **Pan** mode toggle (drag moves the view instead of rotating it)
  and arrow buttons that move the view one step; the centre button resets the view.
  Shortcuts: right-drag or two-finger drag always pans, arrow keys pan, `P` toggles pan mode.

## Project structure

```
src/
  App.tsx                hash router: gallery or a lazily loaded sub-app
  router.ts              tiny hash router (works on any static host)
  catalog.ts             registry of sub-apps (title, group, topics, thumbnail, lazy loader)
  landing/               gallery page with search + filters, SVG thumbnails
  sources/index.ts       the shared bibliography used by every explorer
  engine/                shared explorer engine
    Explorer.tsx         canvas + legend + info panel + toolbar for any model
    SceneShell.tsx       lights, environment, camera rig, cutaway, labels
    Selectable.tsx       hover / select / isolate for any part (`groups` lets a tissue light up shared cell parts)
    types.ts             PartInfo and ExplorerConfig
    store.ts, exportGLB.ts, ui/, lib/ (geometry, noise, materials, clipping, instancing)
  apps/
    human-cell/          config.ts, data/ (layout, organelles), organelles/ (19 assets), Cell.tsx
    euglena/             config.ts, data/ (layout, parts), parts/ (24 assets), Euglena.tsx
    amoeba/              config.ts, data/ (layout, parts), parts/ (Body, Inner), Amoeba.tsx
    paramecium/          config.ts, data/ (layout, parts), parts/ (12 assets), Paramecium.tsx
    plant-cell/          config.ts, data/ (layout, parts), parts/ (22 structures), PlantCell.tsx
    leaf-tissue/         config.ts, data/ (layout, parts), parts/ (cells, structures), LeafTissue.tsx
```

## Adding a new explorer

1. Create `src/apps/<id>/` with a `data/parts.ts` (a `PartInfo` per structure, each with `sources`,
   `funFact` and `funFactSource`), a model component that wraps each part in `<Selectable id="...">`,
   and a `config.ts` (`ExplorerConfig`).
2. Add `src/apps/<id>/index.tsx` that default-exports `<Explorer config={...}><YourModel /></Explorer>`.
3. Register it in `src/catalog.ts` with a thumbnail. It will appear in the gallery, search and filters.

## Content and sources

Explanations are summarised in our own words and every statement is backed by a listed source.
The bibliography is in `src/sources/index.ts`:

- **Human cell:** mainly OpenStax *Biology 2e* and *Anatomy and Physiology* (free textbooks), plus
  MedlinePlus (NIH), NCBI Bookshelf textbooks and peer-reviewed papers for specific facts.
- **Euglena:** Wikipedia's *Euglena* and *Euglenid* pages, checked against the expert review they cite
  (Leander, Lax, Karnkowska & Simpson 2017, *Euglenida*, Handbook of the Protists), plus primary papers
  (e.g. Bouck et al. 1978 on flagellar hairs, Iseki et al. 2002 on the photoreceptor) and OpenStax for general cell biology.
- **Plant cell and leaf tissue:** Wikipedia's *Plant cell*, *Epidermis (botany)*, *Leaf*, *Stoma*, *Plant cuticle* and
  organelle pages, checked against OpenStax *Biology 2e* and PMC papers on cortical microtubules and cellulose synthase.
  OpenStax is linked for fact-checking only; no text is copied.
- **Amoeba:** Wikipedia's *Amoeba (genus)*, *Amoeba*, *Amoeba proteus*, *Pseudopodia*, *Ectoplasm*, *Endoplasm*,
  *Contractile vacuole*, *Phagocytosis* and *Cell nucleus* pages, plus a Carolina Biological student lab sheet for the
  microscope view (layers, nucleus shape, colour).
- **Paramecium:** Wikipedia's *Paramecium* and *Paramecium caudatum* pages, checked against specialist sources:
  Richard Allen's electron-microscopy work (Cell Image Library, J Cell Biol, J Exp Biol), Plattner on trichocysts,
  Katsu-Kimura et al. 2009 on swimming energy, Aury et al. 2006 on the genome, Britannica and UCMP Berkeley.

Scientific notes:
- Structures are enlarged relative to the cell so that they are visible; the info panel gives real details.
- The Euglena model follows the *general euglenid* body plan from the diagram. The **feeding apparatus**
  and **phagosome** belong to euglenids that eat other cells; *Euglena* itself photosynthesises or absorbs
  dissolved nutrients and has only a highly reduced feeding apparatus. Both parts say so in the app.
- Plant cell and leaf models: cell walls, cuticle and organelle counts are illustrative (walls and cuticle are drawn
  thicker than life). The leaf diagram has no veins, so none are modelled. Each part's info panel notes these limits.
- The Amoeba model is one frozen pose of a generalised amoeba; real pseudopods constantly change. Amoebae are nearly
  colourless, so the cell is drawn in neutral greys; tints (violet nucleus, tan endoplasm, coloured food) are only for contrast
  and say so in the info panel. The ectoplasm/endoplasm split follows the diagram; finer layer names (hyaline layer,
  plasmagel, plasmasol) are mentioned but not mapped onto it.
- Animal-cell vacuoles are drawn small on purpose; the large central vacuole is a plant-cell feature.

## Performance notes

- Repeated parts (ribosomes, hairs, granules, mucocysts, cristae…) are instanced; fibre systems are merged into single meshes.
- Geometry is generated once per app lifetime (`engine/lib/cache.ts`).
- The environment map is baked locally from `<Lightformer>`s; no HDR download.
- For low-end mobile, lower `dpr` in `engine/Explorer.tsx` to `[1, 1.5]`.

## Quiz

Every sub-app has a **Quiz** button in the toolbar. Each round draws 10 random questions (at most 2 per part) from that app's 50-question bank in `src/apps/<app>/data/quiz.ts`. Answers give instant feedback (confetti and glow when right, shake and red flash when wrong), then a summary with the questions you missed. There is no timer and nothing is saved. Each question cites the same sources as its part's info panel (fun-fact questions cite the fun fact's source). Keys: 1–4 or A–D to answer, Enter for next, Esc to close.
