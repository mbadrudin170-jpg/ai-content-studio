// TWO BOMBS solids: coarse boxes of the japan45 sets (camera must not sit inside them, aims must not hide behind them)
// + gate waivers (each with its reason). Box = [x0, x1, y0, y1, z0, z1, name].
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // HIRO main street house rows (fronts at x = +-2.8), split at the cross street (z -43.2 .. -36.8); cross-street rows west of x -3.3
  [2.8, 12, 0, 6, -104, -43.2, 'rowE-south'],
  [2.8, 12, 0, 6, -36.8, 40, 'rowE-north'],
  [-12, -2.8, 0, 6, -104, -43.2, 'rowW-south'],
  [-12, -2.8, 0, 6, -36.8, 40, 'rowW-north'],
  [-190, -3.3, 0, 6, -51, -43.2, 'cross-south'],
  [-190, -3.3, 0, 6, -36.8, -29, 'cross-north'],
  // office walls (room 493..507 x -5..5)
  [492.9, 493.1, 0, 3.6, -5.0, 5.0, 'office-wallW'],
  [506.9, 507.1, 0, 3.6, -5.0, 1.0, 'office-wallE'],
  [493, 507, 0, 3.6, 4.9, 5.1, 'office-wallN'],
];
export const LOGIC_SOLIDS: Box[] = [];
type Wv = { key: string; kind: string; why: string };
export const GATE_WAIVERS: Wv[] = [
  {
    key: 'ships1~',
    kind: 'JITTER',
    why: 'v4: intended 0.25 s whip-pan from his face to the hull through the window (motion-blurred, reads as one whip)',
  },
  ...['boss0', 'boss1'].map((key) => ({
    key,
    kind: 'FGBLOCK',
    why: "v3: deliberate over-the-shoulder two-shot - Tsutomu's bandaged 3/4 face is the near half of the frame, the boss the far subject",
  })),
  ...[
    'blast0',
    'blast1',
    'echo0',
    'echo1',
    'echo20',
    'echo21',
    'fire0',
    'fire1',
    'hook0',
    'hook1',
    'old0',
    'old1',
    'thrown0',
    'thrown1',
  ].map((key) => ({
    key,
    kind: 'FGBLOCK',
    why: 'v2 framing: the POV aim is a far point (cloud / burning street / the view) only to set the angle; HE is the subject in the foreground, face kept clear of the caption band (checked on stills).',
  })),
  ...['thrown0', 'thrown1~', 'thrown1'].map((key) => ({
    key,
    kind: 'FLOOR',
    why: 'scripted: "the blast still throws him off his feet" - he is airborne in a short arc 26.30-26.75 s and lands flat at y = 0.',
  })),
  ...['train0', 'train1~', 'train1'].map((key) => ({
    key,
    kind: 'FLOOR',
    why: 'v5: passenger seen through the carriage window - the smaller window rig stands on the carriage floor (y 0.5 above the rail bed), legs hidden by the wall',
  })),
  ...['boss4', 'boss7'].map((key) => ({
    key,
    kind: 'FGBLOCK',
    why: 'v13: deliberate over-the-shoulder push (judge item 6) - his shoulder/head is the soft (FOCUS) foreground edge, the laughing boss the sharp subject; 1 frame at each end of the push',
  })),
  ...['walkin0', 'walkin1'].map((key) => ({
    key,
    kind: 'FGBLOCK',
    why: 'v7: over-the-shoulder walk-in - Tsutomu IS the subject in the near half; the POV aim is the startled clerks behind him',
  })),
  ...['cert0', 'cert3', 'old4', 'old5', 'old6'].map((key) => ({
    key,
    kind: 'FGBLOCK',
    why: 'v8: cert0 = the matched start of the pan off old Tsutomu (he is the subject); cert3 = MS of him beside the certificate (he is the subject)',
  })),
  {
    key: 'cert2',
    kind: 'FGBLOCK',
    why: 'v5: one frame of the push on "both" where old Tsutomu (centred now) overlaps the certificate frame edge - intended MS of him beside it',
  },
];
