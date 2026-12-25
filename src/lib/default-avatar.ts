const avatars = [
  "/assets/avatars/heroui-blue.jpg",
  "/assets/avatars/heroui-green.jpg",
  "/assets/avatars/heroui-purple.jpg",
] as const;

export function defaultAvatarFor(name: string): string {
  let hash = 0;
  for (const character of name.toLocaleLowerCase("es-MX")) hash = (hash * 31 + character.codePointAt(0)!) >>> 0;
  return avatars[hash % avatars.length];
}
