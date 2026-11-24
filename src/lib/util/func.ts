// moves an element to the body: a fixed element inside a blurred one is fixed to that instead of the window
export function portal(node: HTMLElement): { destroy: () => void } {
  document.body.appendChild(node);
  return { destroy(): void { node.remove(); } };
}
