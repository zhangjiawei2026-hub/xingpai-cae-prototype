import type { ReviewIcon } from "./types";

// Standalone SVG shares the prototype's upper-left light and 32-unit geometry.
const faceGradients = [
  ["geoTop", "#f1f7ff", "#82b1f6"], ["geoLeft", "#a5caff", "#538be8"],
  ["geoRight", "#689cf0", "#3f78de"], ["paleTop", "#ffffff", "#dce6f0"],
  ["paleLeft", "#edf3f9", "#becde1"], ["paleRight", "#d9e3ef", "#9bafc8"],
  ["accTop", "#fff3d9", "#ffc35c"], ["accLeft", "#ffd386", "#f5a635"],
  ["accRight", "#fcb752", "#e58512"], ["tealTop", "#e0f7f2", "#9ed7cc"],
  ["tealLeft", "#a8dcd1", "#6aa698"], ["tealRight", "#84c2b4", "#4b897e"],
].map(([id, top, bottom]) =>
  `<linearGradient id="${id}" x2="1" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`,
).join("");

const definitions = `<defs>${faceGradients}<radialGradient id="ground"><stop stop-color="#1b3150" stop-opacity=".24"/><stop offset="1" stop-color="#1b3150" stop-opacity="0"/></radialGradient></defs>`;

const styles = `<style>
.edge{stroke:#1d4796;stroke-width:.85}.quiet{stroke:#7f97b1;stroke-width:.85}
.line{stroke:#34506f;stroke-width:1.4;fill:none}
.accent{stroke:#b2600a;stroke-width:1.4;fill:none}
.highlight{stroke:#fff;stroke-width:.75;fill:none;opacity:.78}
.shadow{fill:url(#ground);stroke:none}
</style>`;

export function wrapIconSvg(art: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" stroke-linecap="round" stroke-linejoin="round">${definitions}${styles}${art}</svg>`;
}

export function svgImageSource(svg: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function iconImageSource(art: string) {
  return svgImageSource(wrapIconSvg(art));
}

export function groupReviewIcons(icons: ReviewIcon[]) {
  const groups = new Map<string, ReviewIcon[]>();
  for (const icon of icons) {
    const group = groups.get(icon.group);
    if (group) group.push(icon);
    else groups.set(icon.group, [icon]);
  }
  return groups;
}
