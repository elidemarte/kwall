/**
 * Runs inside the page. Returns a line for every piece of visible text that runs
 * off the screen, out of the column or box it belongs to, or out of a clipped or
 * scrolling area. Self-contained, because Playwright sends its source to the browser.
 */
export function findOverflow(): string[] {
  const SLACK = 1.5;
  const problems = new Set<string>();
  const screen = document.documentElement.clientWidth;

  if (document.documentElement.scrollWidth > screen) {
    problems.add(`page scrolls sideways (${document.documentElement.scrollWidth}px of content)`);
  }

  const name = (el: Element) =>
    `<${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""}> "${(el.getAttribute("class") ?? "").slice(0, 60)}"`;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    const text = node.textContent?.trim();
    if (!text || !parent || parent.closest("script, style, noscript, .sr-only")) continue;
    if (!parent.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;

    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((r) => r.width > 0);
    if (rects.length === 0) continue;
    const left = Math.min(...rects.map((r) => r.left));
    const right = Math.max(...rects.map((r) => r.right));
    const top = Math.min(...rects.map((r) => r.top));
    const bottom = Math.max(...rects.map((r) => r.bottom));
    const label = `"${text.slice(0, 60)}"`;

    if (left < -SLACK || right > screen + SLACK) {
      problems.add(`${label} runs off the screen`);
      continue;
    }

    // A line's box can be taller than its line-height, so allow some vertical bleed.
    const bleed = parseFloat(getComputedStyle(parent).fontSize) * 0.35;

    for (let box: Element | null = parent; box && box !== document.body; box = box.parentElement) {
      const style = getComputedStyle(box);
      if (style.display === "inline" || style.display === "contents") continue;
      const b = box.getBoundingClientRect();
      const px = (value: string) => parseFloat(value) || 0;
      // Text may not enter a box's side padding, except where a child is pulled out by a negative margin.
      const own = box === parent;
      const innerLeft = b.left + (own ? px(style.paddingLeft) : 0);
      const innerRight = b.right - (own ? px(style.paddingRight) : 0);
      if (left < innerLeft - SLACK || right > innerRight + SLACK) {
        problems.add(`${label} is wider than ${name(box)}`);
        break;
      }
      const drawn =
        style.overflowY !== "visible" ||
        style.backgroundColor !== "rgba(0, 0, 0, 0)" ||
        px(style.borderBottomWidth) > 0;
      if (drawn && (top < b.top - bleed || bottom > b.bottom + bleed)) {
        problems.add(`${label} is taller than ${name(box)}`);
        break;
      }
      if (style.position === "fixed") break;
    }
  }

  // Browsers clip a dropdown's text internally, so measure its options by hand. The
  // default must fit; a longer one may end in an ellipsis, but never be cut mid-letter.
  const pen = document.createElement("canvas").getContext("2d")!;
  const ARROW = 20;
  for (const select of document.querySelectorAll("select")) {
    const style = getComputedStyle(select);
    pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const room = select.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - ARROW;
    for (const option of select.options) {
      const mayShorten = style.textOverflow === "ellipsis" && !option.defaultSelected;
      if (!mayShorten && pen.measureText(option.text).width > room) problems.add(`option "${option.text}" is wider than its dropdown`);
    }
  }
  return [...problems];
}
