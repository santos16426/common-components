"use client";

import { useCallback, useMemo, useState } from "react";
import { ExpandingGallery } from "@/components/expanding-gallery/ExpandingGallery";
import type {
  GalleryItem,
  GalleryTextAnimation,
  ImageHoverEffect,
} from "@/components/expanding-gallery/types";
import {
  ConfigContainer,
  LivePreviewContainer,
  ShowcaseLayout,
  ShowcaseSectionTitle,
  useShowcaseView,
} from "@/components/showcase";
import { useCopySnippet } from "@/hooks/use-copy-snippet";

const FONT_STACKS = [
  { label: "Courier New", value: "'Courier New', Courier, monospace" },
  { label: "Inter", value: "var(--font-inter), ui-sans-serif, sans-serif" },
  {
    label: "Geist",
    value: "var(--font-geist-sans), ui-sans-serif, sans-serif",
  },
  { label: "System UI", value: "ui-sans-serif, system-ui, sans-serif" },
] as const;

const DEFAULT_ITEMS: GalleryItem[] = [
  {
    id: "1",
    title: "Abstract Art",
    description: "Explore vibrant colors and modern geometric designs",
    imageSrc:
      "https://images.unsplash.com/photo-1633885274964-d5a5d914bcb3?q=80&w=687&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "Nature Photography",
    description: "Breathtaking landscapes and natural wonders",
    imageSrc:
      "https://images.unsplash.com/photo-1589194837807-30a2f9540ad9?q=80&w=687&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "Urban Design",
    description: "Modern architecture and city life captured beautifully",
    imageSrc:
      "https://images.unsplash.com/photo-1582644826651-f71401f0f3f6?q=80&w=687&auto=format&fit=crop",
  },
  {
    id: "4",
    title: "Creative Workspace",
    description: "Inspiring workspaces for creative professionals",
    imageSrc:
      "https://images.unsplash.com/photo-1614679967638-fe153775eff6?q=80&w=765&auto=format&fit=crop",
  },
  {
    id: "5",
    title: "Digital Innovation",
    description: "The future of technology and creative tools",
    imageSrc:
      "https://images.unsplash.com/photo-1617195737496-bc30194e3a19?q=80&w=735&auto=format&fit=crop",
  },
];

export default function ExpandingGalleryShowcasePage() {
  const { view } = useShowcaseView();
  const [items, setItems] = useState<GalleryItem[]>(DEFAULT_ITEMS);
  const [heightPx, setHeightPx] = useState(200);
  const [gapPx, setGapPx] = useState(12);
  const [borderRadiusPx, setBorderRadiusPx] = useState(24);
  const [containerWidthPercent, setContainerWidthPercent] = useState(100);
  const [showOverlay, setShowOverlay] = useState(true);
  const [overlayColor, setOverlayColor] = useState("#000000");
  const [overlayOpacityPercent, setOverlayOpacityPercent] = useState(20);
  const [showTitle, setShowTitle] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  const [expandedFlex, setExpandedFlex] = useState(3);
  const [collapsedFlex, setCollapsedFlex] = useState(0.5);
  const [transitionDurationS, setTransitionDurationS] = useState(0.8);
  const [titleFontKey, setTitleFontKey] =
    useState<(typeof FONT_STACKS)[number]["label"]>("Courier New");
  const [titleFontSizePx, setTitleFontSizePx] = useState(22);
  const [titleFontWeight, setTitleFontWeight] = useState(700);
  const [titleColor, setTitleColor] = useState("#ffffff");
  const [descriptionFontKey, setDescriptionFontKey] =
    useState<(typeof FONT_STACKS)[number]["label"]>("Courier New");
  const [descriptionFontSizePx, setDescriptionFontSizePx] = useState(14);
  const [descriptionFontWeight, setDescriptionFontWeight] = useState(400);
  const [descriptionColor, setDescriptionColor] = useState("#ffffff");
  const [imageHoverEffect, setImageHoverEffect] =
    useState<ImageHoverEffect>("grayscale");
  const [textAnimation, setTextAnimation] =
    useState<GalleryTextAnimation>("slideUp");

  const titleFontFamily = useMemo(() => {
    const f = FONT_STACKS.find((x) => x.label === titleFontKey);
    return f?.value ?? FONT_STACKS[0].value;
  }, [titleFontKey]);

  const descriptionFontFamily = useMemo(() => {
    const f = FONT_STACKS.find((x) => x.label === descriptionFontKey);
    return f?.value ?? FONT_STACKS[0].value;
  }, [descriptionFontKey]);

  const copySnippet = useCallback(() => {
    const itemsLiteral = JSON.stringify(items, null, 2);
    return [
      `import { ExpandingGallery } from "@/components/expanding-gallery/ExpandingGallery";`,
      `import type { GalleryItem } from "@/components/expanding-gallery/types";`,
      ``,
      `const items: GalleryItem[] = ${itemsLiteral};`,
      ``,
      `export function Example() {`,
      `  return (`,
      `    <ExpandingGallery`,
      `      items={items}`,
      `      heightPx={${heightPx}}`,
      `      gapPx={${gapPx}}`,
      `      borderRadiusPx={${borderRadiusPx}}`,
      `      containerWidthPercent={${containerWidthPercent}}`,
      `      showOverlay={${showOverlay}}`,
      `      overlayColor="${overlayColor}"`,
      `      overlayOpacityPercent={${overlayOpacityPercent}}`,
      `      showTitle={${showTitle}}`,
      `      showDescription={${showDescription}}`,
      `      expandedFlex={${expandedFlex}}`,
      `      collapsedFlex={${collapsedFlex}}`,
      `      transitionDurationS={${transitionDurationS}}`,
      `      titleFontFamily={${JSON.stringify(titleFontFamily)}}`,
      `      titleFontSizePx={${titleFontSizePx}}`,
      `      titleFontWeight={${titleFontWeight}}`,
      `      titleColor="${titleColor}"`,
      `      descriptionFontFamily={${JSON.stringify(descriptionFontFamily)}}`,
      `      descriptionFontSizePx={${descriptionFontSizePx}}`,
      `      descriptionFontWeight={${descriptionFontWeight}}`,
      `      descriptionColor="${descriptionColor}"`,
      `      imageHoverEffect="${imageHoverEffect}"`,
      `      textAnimation="${textAnimation}"`,
      `    />`,
      `  );`,
      `}`,
    ].join("\n");
  }, [
    items,
    heightPx,
    gapPx,
    borderRadiusPx,
    containerWidthPercent,
    showOverlay,
    overlayColor,
    overlayOpacityPercent,
    showTitle,
    showDescription,
    expandedFlex,
    collapsedFlex,
    transitionDurationS,
    titleFontFamily,
    titleFontSizePx,
    titleFontWeight,
    titleColor,
    descriptionFontFamily,
    descriptionFontSizePx,
    descriptionFontWeight,
    descriptionColor,
    imageHoverEffect,
    textAnimation,
  ]);

  const { copy, isCopied } = useCopySnippet(copySnippet);
  const codeExample = useMemo(() => copySnippet(), [copySnippet]);

  function updateItem(
    index: number,
    patch: Partial<Pick<GalleryItem, "title" | "description" | "imageSrc">>,
  ) {
    setItems((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], ...patch };
      return next;
    });
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function addItem() {
    const n = items.length + 1;
    setItems((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}`,
        title: `New item ${n}`,
        description: "Description",
        imageSrc:
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
      },
    ]);
  }

  return (
    <ShowcaseLayout>
      <LivePreviewContainer
        headerActions={
          <button
            type="button"
            onClick={() => void copy()}
            className="rounded-md border border-blue-600/80 bg-blue-600/20 px-3 py-1.5 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-600/30"
          >
            {isCopied ? "Copied!" : "Copy to Clipboard"}
          </button>
        }
      >
        {view === "preview" ? (
          <ExpandingGallery
            items={items}
            heightPx={heightPx}
            gapPx={gapPx}
            borderRadiusPx={borderRadiusPx}
            containerWidthPercent={containerWidthPercent}
            showOverlay={showOverlay}
            overlayColor={overlayColor}
            overlayOpacityPercent={overlayOpacityPercent}
            showTitle={showTitle}
            showDescription={showDescription}
            expandedFlex={expandedFlex}
            collapsedFlex={collapsedFlex}
            transitionDurationS={transitionDurationS}
            titleFontFamily={titleFontFamily}
            titleFontSizePx={titleFontSizePx}
            titleFontWeight={titleFontWeight}
            titleColor={titleColor}
            descriptionFontFamily={descriptionFontFamily}
            descriptionFontSizePx={descriptionFontSizePx}
            descriptionFontWeight={descriptionFontWeight}
            descriptionColor={descriptionColor}
            imageHoverEffect={imageHoverEffect}
            textAnimation={textAnimation}
          />
        ) : (
          <pre className="max-h-full w-full overflow-auto text-left font-mono text-xs leading-relaxed tracking-tight text-zinc-300 [overflow-wrap:anywhere] whitespace-pre-wrap">
            {codeExample}
          </pre>
        )}
      </LivePreviewContainer>

      <ConfigContainer>
        <div className="space-y-3">
          <ShowcaseSectionTitle>Content</ShowcaseSectionTitle>
          <p className="text-xs text-zinc-500">{items.length} items</p>
          <ul className="space-y-3">
            {items.map((item, index) => (
              <li
                key={item.id}
                className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-zinc-400">
                    Item {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="text-zinc-500 hover:text-red-400"
                    aria-label={`Remove item ${index + 1}`}
                  >
                    ×
                  </button>
                </div>
                <input
                  className="mb-2 w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
                  value={item.title}
                  onChange={(e) => updateItem(index, { title: e.target.value })}
                  placeholder="Title"
                />
                <textarea
                  className="mb-2 w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
                  value={item.description}
                  onChange={(e) =>
                    updateItem(index, { description: e.target.value })
                  }
                  placeholder="Description"
                  rows={2}
                />
                <input
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white"
                  value={item.imageSrc}
                  onChange={(e) =>
                    updateItem(index, { imageSrc: e.target.value })
                  }
                  placeholder="Image URL"
                />
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={addItem}
            className="w-full rounded-lg border border-dashed border-zinc-600 py-2 text-sm font-medium text-pink-400 hover:border-pink-500/60"
          >
            + Add gallery item
          </button>
        </div>

        <div className="space-y-3">
          <ShowcaseSectionTitle>Layout</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Height</span>
              <span className="font-mono text-zinc-300">{heightPx}px</span>
            </span>
            <input
              type="range"
              min={200}
              max={800}
              step={10}
              value={heightPx}
              onChange={(e) => setHeightPx(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Gap</span>
              <span className="font-mono text-zinc-300">{gapPx}px</span>
            </span>
            <input
              type="range"
              min={0}
              max={48}
              step={1}
              value={gapPx}
              onChange={(e) => setGapPx(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Border radius</span>
              <span className="font-mono text-zinc-300">
                {borderRadiusPx}px
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={48}
              step={1}
              value={borderRadiusPx}
              onChange={(e) => setBorderRadiusPx(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Container width</span>
              <span className="font-mono text-zinc-300">
                {containerWidthPercent}%
              </span>
            </span>
            <input
              type="range"
              min={40}
              max={100}
              step={1}
              value={containerWidthPercent}
              onChange={(e) => setContainerWidthPercent(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
        </div>

        <div className="space-y-3">
          <ShowcaseSectionTitle>Style</ShowcaseSectionTitle>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Show overlay</span>
            <button
              type="button"
              role="switch"
              aria-checked={showOverlay}
              onClick={() => setShowOverlay((v) => !v)}
              className={`relative h-7 w-12 rounded-full transition-colors ${showOverlay ? "bg-pink-600" : "bg-zinc-700"}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition-transform ${showOverlay ? "translate-x-5" : ""}`}
              />
            </button>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Overlay color</span>
            <span className="flex items-center gap-2">
              <input
                type="color"
                value={overlayColor}
                onChange={(e) => setOverlayColor(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-zinc-700 bg-zinc-900"
              />
              <input
                className="w-24 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white"
                value={overlayColor}
                onChange={(e) => setOverlayColor(e.target.value)}
              />
            </span>
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Overlay opacity</span>
              <span className="font-mono text-zinc-300">
                {overlayOpacityPercent}%
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={overlayOpacityPercent}
              onChange={(e) => setOverlayOpacityPercent(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Show title</span>
            <button
              type="button"
              role="switch"
              aria-checked={showTitle}
              onClick={() => setShowTitle((v) => !v)}
              className={`relative h-7 w-12 rounded-full transition-colors ${showTitle ? "bg-pink-600" : "bg-zinc-700"}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition-transform ${showTitle ? "translate-x-5" : ""}`}
              />
            </button>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Show description</span>
            <button
              type="button"
              role="switch"
              aria-checked={showDescription}
              onClick={() => setShowDescription((v) => !v)}
              className={`relative h-7 w-12 rounded-full transition-colors ${showDescription ? "bg-pink-600" : "bg-zinc-700"}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition-transform ${showDescription ? "translate-x-5" : ""}`}
              />
            </button>
          </label>
        </div>

        <div className="space-y-3">
          <ShowcaseSectionTitle>Animation</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Expanded size</span>
              <span className="font-mono text-zinc-300">{expandedFlex}</span>
            </span>
            <input
              type="range"
              min={1}
              max={6}
              step={0.25}
              value={expandedFlex}
              onChange={(e) => setExpandedFlex(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Collapsed size</span>
              <span className="font-mono text-zinc-300">{collapsedFlex}</span>
            </span>
            <input
              type="range"
              min={0.25}
              max={2}
              step={0.05}
              value={collapsedFlex}
              onChange={(e) => setCollapsedFlex(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Transition speed</span>
              <span className="font-mono text-zinc-300">
                {transitionDurationS.toFixed(1)}s
              </span>
            </span>
            <input
              type="range"
              min={0.2}
              max={2}
              step={0.1}
              value={transitionDurationS}
              onChange={(e) => setTransitionDurationS(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
        </div>

        <div className="space-y-3">
          <ShowcaseSectionTitle>Title text</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Title font</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              value={titleFontKey}
              onChange={(e) =>
                setTitleFontKey(
                  e.target.value as (typeof FONT_STACKS)[number]["label"],
                )
              }
            >
              {FONT_STACKS.map((f) => (
                <option key={f.label} value={f.label}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Title size</span>
              <span className="font-mono text-zinc-300">
                {titleFontSizePx}px
              </span>
            </span>
            <input
              type="range"
              min={12}
              max={40}
              step={1}
              value={titleFontSizePx}
              onChange={(e) => setTitleFontSizePx(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Title weight</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              value={titleFontWeight}
              onChange={(e) => setTitleFontWeight(Number(e.target.value))}
            >
              {[400, 500, 600, 700, 800].map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Title color</span>
            <span className="flex items-center gap-2">
              <input
                type="color"
                value={titleColor}
                onChange={(e) => setTitleColor(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-zinc-700"
              />
              <input
                className="w-24 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white"
                value={titleColor}
                onChange={(e) => setTitleColor(e.target.value)}
              />
            </span>
          </label>
        </div>

        <div className="space-y-3">
          <ShowcaseSectionTitle>Description text</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Description font</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              value={descriptionFontKey}
              onChange={(e) =>
                setDescriptionFontKey(
                  e.target.value as (typeof FONT_STACKS)[number]["label"],
                )
              }
            >
              {FONT_STACKS.map((f) => (
                <option key={f.label} value={f.label}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Description size</span>
              <span className="font-mono text-zinc-300">
                {descriptionFontSizePx}px
              </span>
            </span>
            <input
              type="range"
              min={10}
              max={24}
              step={1}
              value={descriptionFontSizePx}
              onChange={(e) => setDescriptionFontSizePx(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Description weight</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              value={descriptionFontWeight}
              onChange={(e) => setDescriptionFontWeight(Number(e.target.value))}
            >
              {[400, 500, 600, 700].map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Description color</span>
            <span className="flex items-center gap-2">
              <input
                type="color"
                value={descriptionColor}
                onChange={(e) => setDescriptionColor(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-zinc-700"
              />
              <input
                className="w-24 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white"
                value={descriptionColor}
                onChange={(e) => setDescriptionColor(e.target.value)}
              />
            </span>
          </label>
        </div>

        <div className="space-y-3">
          <ShowcaseSectionTitle>Effects</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Image hover</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              value={imageHoverEffect}
              onChange={(e) =>
                setImageHoverEffect(e.target.value as ImageHoverEffect)
              }
            >
              <option value="none">None</option>
              <option value="zoom">Zoom</option>
              <option value="grayscale">Grayscale</option>
              <option value="brightness">Brightness</option>
              <option value="blur">Blur</option>
              <option value="sepia">Sepia</option>
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Text animation</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              value={textAnimation}
              onChange={(e) =>
                setTextAnimation(e.target.value as GalleryTextAnimation)
              }
            >
              <option value="slideUp">Slide up</option>
              <option value="slideDown">Slide down</option>
              <option value="fadeIn">Fade in</option>
              <option value="scale">Scale</option>
              <option value="none">None</option>
            </select>
          </label>
        </div>
      </ConfigContainer>
    </ShowcaseLayout>
  );
}
