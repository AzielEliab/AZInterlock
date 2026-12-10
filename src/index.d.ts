export interface Input {
  leftDomain: string;
  rightDomain: string;
  leftSubject: string;
  rightSubject: string;
}
export type Preview = { ok: true; mode: 'preview'; result: Readonly<Record<string, unknown>> } | { ok: false; mode: 'preview'; reason: string };
export function preview(input: Input): Preview;
