import { icons } from "./icons";

/** A tool or company logo. Shows nothing for names without one. */
export function Icon({ name }: { name: string }) {
  const d = icons[name];
  return d ? <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg> : null;
}
