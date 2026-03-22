"use client";

import { useCallback, useMemo, useState } from "react";

import { GridGallery } from "@/components/grid-gallery/GridGallery";
import type {
  GridScrollDirection,
  GridGalleryItem,
  GridHoverEffect,
  GridOverlayStyle,
} from "@/components/grid-gallery/types";
import {
  ConfigContainer,
  LivePreviewContainer,
  ShowcaseLayout,
  ShowcaseSectionTitle,
  useShowcaseView,
} from "@/components/showcase";
import { useCopySnippet } from "@/hooks/use-copy-snippet";

const DEFAULT_ITEMS: GridGalleryItem[] = [
  {
    id: "1",
    title: "Modern Living",
    description: "Clean lines and soft light",
    imageSrc:
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "2",
    title: "Workspace",
    description: "Productivity essentials",
    imageSrc:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "3",
    title: "Minimalist Hall",
    description: "Architectural symmetry",
    imageSrc:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "4",
    title: "Portrait Mode",
    description: "Capturing the moment",
    imageSrc:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "5",
    title: "Abstract Art",
    description: "Fluid shapes and colors",
    imageSrc:
      "https://images.unsplash.com/photo-1621600411688-4be93cd68504?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "6",
    title: "Morning Fog",
    description: "Nature's silence",
    imageSrc:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "7",
    title: "Ocean Waves",
    description: "Serenity in motion",
    imageSrc:
      "https://images.unsplash.com/photo-1707343843437-caacff5cfa74?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "8",
    title: "Yosemite",
    description: "Valley view",
    imageSrc:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "9",
    title: "Urban Architecture",
    description: "City perspectives",
    imageSrc:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&auto=format&fit=crop&q=60",
  },
];

export default function GridGalleryShowcasePage() {
  const { view } = useShowcaseView();
  const [items, setItems] = useState<GridGalleryItem[]>(DEFAULT_ITEMS);
  const [columnCount, setColumnCount] = useState(3);
  const [gapPx, setGapPx] = useState(20);
  const [borderRadiusPx, setBorderRadiusPx] = useState(0);
  const [gridWidthPercent, setGridWidthPercent] = useState(100);
  const [heightPx, setHeightPx] = useState(600);
  const [showTitle, setShowTitle] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  const [overlayStyle, setOverlayStyle] =
    useState<GridOverlayStyle>("gradient");
  const [gradientColor, setGradientColor] = useState("#000000");
  const [gradientOpacityPercent, setGradientOpacityPercent] = useState(80);
  const [textColor, setTextColor] = useState("#ffffff");
  const [imageHoverEffect, setImageHoverEffect] =
    useState<GridHoverEffect>("zoom");
  const [scrollDurationS, setScrollDurationS] = useState(100);
  const [scrollDirection, setScrollDirection] =
    useState<GridScrollDirection>("alternating");
  const [edgeFade, setEdgeFade] = useState(true);
  const [cardBackgroundColor, setCardBackgroundColor] = useState("#1a1a1a");

  const copySnippet = useCallback(() => {
    const itemsLiteral = JSON.stringify(items, null, 2);
    return [
      `import { GridGallery } from "@/components/grid-gallery/GridGallery";`,
      `import type { GridGalleryItem } from "@/components/grid-gallery/types";`,
      ``,
      `const items: GridGalleryItem[] = ${itemsLiteral};`,
      ``,
      `export function Example() {`,
      `  return (`,
      `    <GridGallery`,
      `      items={items}`,
      `      columnCount={${columnCount}}`,
      `      gapPx={${gapPx}}`,
      `      borderRadiusPx={${borderRadiusPx}}`,
      `      gridWidthPercent={${gridWidthPercent}}`,
      `      heightPx={${heightPx}}`,
      `      showTitle={${showTitle}}`,
      `      showDescription={${showDescription}}`,
      `      overlayStyle="${overlayStyle}"`,
      `      gradientColor="${gradientColor}"`,
      `      gradientOpacityPercent={${gradientOpacityPercent}}`,
      `      textColor="${textColor}"`,
      `      imageHoverEffect="${imageHoverEffect}"`,
      `      scrollDurationS={${scrollDurationS}}`,
      `      scrollDirection="${scrollDirection}"`,
      `      edgeFade={${edgeFade}}`,
      `      cardBackgroundColor="${cardBackgroundColor}"`,
      `    />`,
      `  );`,
      `}`,
    ].join("\n");
  }, [
    items,
    columnCount,
    gapPx,
    borderRadiusPx,
    gridWidthPercent,
    heightPx,
    showTitle,
    showDescription,
    overlayStyle,
    gradientColor,
    gradientOpacityPercent,
    textColor,
    imageHoverEffect,
    scrollDurationS,
    scrollDirection,
    edgeFade,
    cardBackgroundColor,
  ]);

  const { copy, isCopied } = useCopySnippet(copySnippet);
  const codeExample = useMemo(() => copySnippet(), [copySnippet]);

  function updateItem(
    index: number,
    patch: Partial<
      Pick<GridGalleryItem, "title" | "description" | "imageSrc">
    >,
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
          <GridGallery
            items={items}
            columnCount={columnCount}
            gapPx={gapPx}
            borderRadiusPx={borderRadiusPx}
            gridWidthPercent={gridWidthPercent}
            heightPx={heightPx}
            showTitle={showTitle}
            showDescription={showDescription}
            overlayStyle={overlayStyle}
            gradientColor={gradientColor}
            gradientOpacityPercent={gradientOpacityPercent}
            textColor={textColor}
            imageHoverEffect={imageHoverEffect}
            scrollDurationS={scrollDurationS}
            scrollDirection={scrollDirection}
            edgeFade={edgeFade}
            cardBackgroundColor={cardBackgroundColor}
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
          <p className="text-xs text-zinc-500">
            Images ({items.length} items total)
          </p>
          <ul className="space-y-3">
            {items.map((item, index) => (
              <li
                key={item.id}
                className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-zinc-400">
                    {item.title || `Item ${index + 1}`}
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
            + Add image
          </button>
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
          <ShowcaseSectionTitle>Layout</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Columns</span>
              <span className="font-mono text-zinc-300">{columnCount}</span>
            </span>
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={columnCount}
              onChange={(e) => setColumnCount(Number(e.target.value))}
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
        </div>

        <div className="space-y-3">
          <ShowcaseSectionTitle>Dimensions</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Radius</span>
              <span className="font-mono text-zinc-300">{borderRadiusPx}px</span>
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
              <span>Grid width</span>
              <span className="font-mono text-zinc-300">
                {gridWidthPercent}%
              </span>
            </span>
            <input
              type="range"
              min={40}
              max={100}
              step={1}
              value={gridWidthPercent}
              onChange={(e) => setGridWidthPercent(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Height (scroll mode)</span>
              <span className="font-mono text-zinc-300">{heightPx}px</span>
            </span>
            <input
              type="range"
              min={320}
              max={900}
              step={10}
              value={heightPx}
              onChange={(e) => setHeightPx(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
        </div>

        <div className="space-y-3">
          <ShowcaseSectionTitle>Style</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Overlay style</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              value={overlayStyle}
              onChange={(e) =>
                setOverlayStyle(e.target.value as GridOverlayStyle)
              }
            >
              <option value="gradient">Gradient</option>
              <option value="solid">Solid</option>
            </select>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Text color</span>
            <span className="flex items-center gap-2">
              <input
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-zinc-700 bg-zinc-900"
              />
              <input
                className="w-24 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
              />
            </span>
          </label>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Hover effect</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              value={imageHoverEffect}
              onChange={(e) =>
                setImageHoverEffect(e.target.value as GridHoverEffect)
              }
            >
              <option value="zoom">Zoom</option>
              <option value="none">None</option>
            </select>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Gradient color</span>
            <span className="flex items-center gap-2">
              <input
                type="color"
                value={gradientColor}
                onChange={(e) => setGradientColor(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-zinc-700 bg-zinc-900"
              />
              <input
                className="w-24 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white"
                value={gradientColor}
                onChange={(e) => setGradientColor(e.target.value)}
              />
            </span>
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Gradient opacity</span>
              <span className="font-mono text-zinc-300">
                {gradientOpacityPercent}%
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={gradientOpacityPercent}
              onChange={(e) =>
                setGradientOpacityPercent(Number(e.target.value))
              }
              className="w-full accent-pink-500"
            />
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Card background</span>
            <span className="flex items-center gap-2">
              <input
                type="color"
                value={cardBackgroundColor}
                onChange={(e) => setCardBackgroundColor(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-zinc-700 bg-zinc-900"
              />
              <input
                className="w-24 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white"
                value={cardBackgroundColor}
                onChange={(e) => setCardBackgroundColor(e.target.value)}
              />
            </span>
          </label>
        </div>

        <div className="space-y-3">
          <ShowcaseSectionTitle>Animation</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Animation</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              defaultValue="scroll-loop"
              disabled
            >
              <option value="scroll-loop">Scroll loop</option>
            </select>
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Scroll speed</span>
              <span className="font-mono text-zinc-300">{scrollDurationS}s</span>
            </span>
            <input
              type="range"
              min={20}
              max={200}
              step={5}
              value={scrollDurationS}
              onChange={(e) => setScrollDurationS(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Direction</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              value={scrollDirection}
              onChange={(e) =>
                setScrollDirection(e.target.value as GridScrollDirection)
              }
            >
              <option value="alternating">Alternating</option>
              <option value="down">Down</option>
              <option value="up">Up</option>
            </select>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Edge fade</span>
            <button
              type="button"
              role="switch"
              aria-checked={edgeFade}
              onClick={() => setEdgeFade((v) => !v)}
              className={`relative h-7 w-12 rounded-full transition-colors ${edgeFade ? "bg-pink-600" : "bg-zinc-700"}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition-transform ${edgeFade ? "translate-x-5" : ""}`}
              />
            </button>
          </label>
        </div>
      </ConfigContainer>
    </ShowcaseLayout>
  );
}
