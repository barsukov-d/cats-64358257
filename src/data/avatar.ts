function svgAvatar(bgColor: string, emoji: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <circle cx="60" cy="60" r="60" fill="${bgColor}" />
    <text x="50%" y="55%" font-size="56" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function catAvatar(bgColor: string): string {
  return svgAvatar(bgColor, "🐱");
}
