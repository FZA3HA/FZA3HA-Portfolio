/**
 * Signal signatures for THE INSTRUMENT.
 *
 * Each station tunes the field with its own abstract signature. These are
 * purely visual parameters (never claims about a project's features):
 * amplitude, wave frequency, twist, drift speed, ring radius and how much
 * ember signal the lattice shows.
 */
export interface SignalSignature {
  amp: number;
  freq: number;
  twist: number;
  speed: number;
  radius: number;
  ember: number;
}

export const IDLE_SIGNATURE: SignalSignature = {
  amp: 0.3,
  freq: 1.2,
  twist: 0.3,
  speed: 0.45,
  radius: 1,
  ember: 0.18,
};

export const CONTACT_SIGNATURE: SignalSignature = {
  amp: 0.22,
  freq: 0.6,
  twist: 0.05,
  speed: 0.25,
  radius: 1.22,
  ember: 0.24,
};

/** Abstract per-project signatures, keyed by project slug. */
export const PROJECT_SIGNATURES: Record<string, SignalSignature> = {
  skyv: { amp: 0.62, freq: 2.2, twist: 1.5, speed: 0.95, radius: 0.88, ember: 0.58 },
  'one-dental-lab': { amp: 0.3, freq: 0.8, twist: 0.12, speed: 0.35, radius: 1.18, ember: 0.34 },
  'wedding-invitation': { amp: 0.46, freq: 1.5, twist: 0.7, speed: 0.6, radius: 1.06, ember: 0.64 },
  imsakiyah: { amp: 0.52, freq: 1.9, twist: -0.95, speed: 0.75, radius: 0.95, ember: 0.48 },
};

export function signatureFor(station: string | null): SignalSignature {
  if (!station) return IDLE_SIGNATURE;
  if (station === 'contact') return CONTACT_SIGNATURE;
  return PROJECT_SIGNATURES[station] ?? IDLE_SIGNATURE;
}
