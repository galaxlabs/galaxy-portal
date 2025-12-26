export function hasRole(userRoles = [], required = []) {
  const set = new Set(userRoles || []);
  return required.some((r) => set.has(r));
}

export const REVIEW_ROLES = ["Moderator", "Editor", "System Manager"];
