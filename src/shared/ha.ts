// Minimal Home Assistant frontend types and helpers, so the bundle needs no
// HA packages at build time.

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface EntityRegistryEntry {
  entity_id: string;
  device_id?: string | null;
  area_id?: string | null;
  hidden?: boolean;
  entity_category?: string | null;
  platform?: string;
}

export interface DeviceRegistryEntry {
  id: string;
  area_id?: string | null;
  name?: string | null;
  name_by_user?: string | null;
  manufacturer?: string | null;
  model?: string | null;
}

export interface AreaRegistryEntry {
  area_id: string;
  name: string;
  icon?: string | null;
  floor_id?: string | null;
  picture?: string | null;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities: Record<string, EntityRegistryEntry>;
  devices: Record<string, DeviceRegistryEntry>;
  areas: Record<string, AreaRegistryEntry>;
  floors?: Record<string, { floor_id: string; name: string; level?: number | null }>;
  user?: { name?: string };
  locale: { language: string; time_format?: string };
  language: string;
  config: { unit_system: { temperature: string }; time_zone: string };
  themes?: { darkMode?: boolean };
  callService(domain: string, service: string, data?: Record<string, any>, target?: Record<string, any>): Promise<unknown>;
  callWS?<T = unknown>(msg: Record<string, any>): Promise<T>;
}

export interface LovelaceCardConfig {
  type: string;
  [key: string]: any;
}

export function fireEvent(node: HTMLElement | Window, type: string, detail: any = {}): void {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
}

export function navigate(path: string): void {
  history.pushState(null, "", path);
  fireEvent(window, "location-changed", { replace: false });
}

export function moreInfo(node: HTMLElement, entityId: string): void {
  fireEvent(node, "hass-more-info", { entityId });
}

export const domain = (entityId: string): string => entityId.split(".", 1)[0];
export const objectId = (entityId: string): string => entityId.split(".", 2)[1] ?? "";

export function friendlyName(hass: HomeAssistant, entityId: string): string {
  return hass.states[entityId]?.attributes.friendly_name ?? objectId(entityId).replace(/_/g, " ");
}

/** Area of an entity: its own area, or else its device's area. */
export function entityArea(hass: HomeAssistant, entityId: string): string | undefined {
  const entry = hass.entities?.[entityId];
  if (!entry) return undefined;
  if (entry.area_id) return entry.area_id;
  if (entry.device_id) return hass.devices?.[entry.device_id]?.area_id ?? undefined;
  return undefined;
}

/** Visible, user-facing entity ids (no hidden or config/diagnostic entities). */
export function visibleEntities(hass: HomeAssistant, hidden: string[] = []): string[] {
  return Object.keys(hass.states).filter((id) => {
    if (hidden.includes(id)) return false;
    const entry = hass.entities?.[id];
    if (!entry) return true;
    return !entry.hidden && !entry.entity_category;
  });
}

export function areaEntities(hass: HomeAssistant, areaId: string, hidden: string[] = []): string[] {
  return visibleEntities(hass, hidden).filter((id) => entityArea(hass, id) === areaId);
}

export const isOn = (s?: HassEntity): boolean =>
  !!s && !["off", "unavailable", "unknown", "idle", "standby", "closed", "locked", "not_home"].includes(s.state);

export const deviceClass = (s?: HassEntity): string | undefined => s?.attributes.device_class;

export function numeric(s?: HassEntity): number | undefined {
  if (!s) return undefined;
  const n = parseFloat(s.state);
  return Number.isFinite(n) ? n : undefined;
}

export function formatTime(hass: HomeAssistant, date: Date): string {
  const tf = hass.locale?.time_format;
  const hour12 = tf === "12" ? true : tf === "24" ? false : undefined;
  return date.toLocaleTimeString(hass.locale?.language || undefined, {
    hour: "numeric",
    minute: "2-digit",
    hour12,
  });
}

/** Load HA's card helpers (createCardElement) and make sure ha-form is defined. */
export async function cardHelpers(): Promise<any> {
  const w = window as any;
  return w.loadCardHelpers ? w.loadCardHelpers() : undefined;
}

export async function ensureHaForm(): Promise<void> {
  if (customElements.get("ha-form")) return;
  const helpers = await cardHelpers();
  const card = helpers?.createCardElement({ type: "entities", entities: [] });
  await card?.constructor?.getConfigElement?.();
}

/** Register a card in the card picker. */
export function registerCard(type: string, name: string, description: string): void {
  const w = window as any;
  w.customCards = w.customCards || [];
  if (w.customCards.some((c: any) => c.type === type)) return;
  w.customCards.push({ type, name, description, preview: true, documentationURL: "https://github.com/NathanBland/glowline-dashboard" });
}
