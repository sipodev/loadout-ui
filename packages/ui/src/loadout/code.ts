import { themes } from "../themes";
import {
  corners,
  iconPackages,
  isLoadout,
  type Loadout,
  palettesOf,
  textSizes,
  themeOptions,
} from "./options";

/*
 * A code is the loadout itself, not a name for one stored somewhere: the choices packed into 54 bits,
 * four bits to catch typing mistakes, and all 58 mixed so that a small change gives a very different
 * code. Every step can be undone, so a link or a command works without a server.
 */

/** Base 58: letters and digits without 0, O, I and l, which are easy to mix up. */
const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const base = BigInt(alphabet.length);

export const codeLength = 10;

/** Raise this only if a code's fields change. Longer lists of options don't need it. */
const version = 1;

/** How many bits each field gets, first field lowest. The spare room is for later options. */
const fields = {
  version: 3n,
  theme: 4n,
  palette: 4n,
  mode: 2n,
  titleFont: 4n,
  baseFont: 4n,
  icons: 3n,
  corners: 3n,
  textSize: 3n,
  color: 24n,
} as const;
type Values = Record<keyof typeof fields, number>;
const fieldNames = Object.keys(fields) as (keyof typeof fields)[];

const dataBits = 54n;
const checkBits = 4n;
const halfBits = (dataBits + checkBits) / 2n;

/** The palette number that means "custom". */
const customPalette = 15;
const modes = ["light", "dark"] as const;

const mask = (bits: bigint) => (1n << bits) - 1n;

/** Four bits that depend on all the data. */
const checkOf = (data: bigint) =>
  (BigInt.asUintN(64, (data ^ (data >> 27n)) * 0x2545f4914f6cdd1dn) >> 60n) & mask(checkBits);

const roundKeys = [0x1f3d5b79n, 0x0a4c6e81n, 0x15b2d397n, 0x09e3779bn] as const;

function scramble(half: bigint, key: bigint): bigint {
  let value = BigInt.asUintN(64, (half ^ key) * 0x9e3779b1n);
  value ^= value >> 15n;
  value = BigInt.asUintN(64, value * 0x85ebca77n);
  return (value ^ (value >> 13n)) & mask(halfBits);
}

/** A Feistel network, which can be undone whatever `scramble` does. */
function mix(value: bigint): bigint {
  let left = value >> halfBits;
  let right = value & mask(halfBits);
  for (const key of roundKeys) [left, right] = [right, left ^ scramble(right, key)];
  return (left << halfBits) | right;
}

function unmix(value: bigint): bigint {
  let left = value >> halfBits;
  let right = value & mask(halfBits);
  for (const key of roundKeys.toReversed()) [left, right] = [right ^ scramble(left, key), left];
  return (left << halfBits) | right;
}

/** The loadout's 10-character code. The same choices always give the same code. */
export function encodeLoadout(loadout: Loadout): string {
  if (!isLoadout(loadout))
    throw new RangeError("This loadout has a choice its theme doesn't offer.");
  const options = themeOptions[loadout.theme];
  const custom = loadout.palette === "custom";
  const values: Values = {
    version,
    theme: themes.findIndex(({ id }) => id === loadout.theme),
    palette: custom
      ? customPalette
      : palettesOf(loadout.theme).findIndex(({ id }) => id === loadout.palette),
    mode: modes.indexOf(loadout.mode),
    titleFont: options.titleFonts.indexOf(loadout.titleFont),
    baseFont: options.baseFonts.indexOf(loadout.baseFont),
    icons: iconPackages.findIndex(({ id }) => id === loadout.icons),
    corners: corners.findIndex(({ id }) => id === loadout.corners),
    textSize: textSizes.indexOf(loadout.textSize),
    color: custom ? Number.parseInt(loadout.color?.slice(1) ?? "0", 16) : 0,
  };

  let data = 0n;
  let shift = 0n;
  for (const name of fieldNames) {
    data |= BigInt(values[name]) << shift;
    shift += fields[name];
  }

  let rest = mix(data | (checkOf(data) << dataBits));
  let code = "";
  while (code.length < codeLength) {
    code = alphabet.charAt(Number(rest % base)) + code;
    rest /= base;
  }
  return code;
}

/** The loadout a code stands for, or undefined if it isn't a real code. */
export function decodeLoadout(code: string): Loadout | undefined {
  if (code.length !== codeLength) return undefined;
  let value = 0n;
  for (const character of code) {
    const digit = alphabet.indexOf(character);
    if (digit < 0) return undefined;
    value = value * base + BigInt(digit);
  }
  if (value > mask(dataBits + checkBits)) return undefined;

  value = unmix(value);
  const data = value & mask(dataBits);
  if (value >> dataBits !== checkOf(data)) return undefined;

  let shift = 0n;
  const read = (name: keyof typeof fields) => {
    const field = Number((data >> shift) & mask(fields[name]));
    shift += fields[name];
    return [name, field] as const;
  };
  const values = Object.fromEntries(fieldNames.map(read)) as Values;

  const theme = themes[values.theme];
  if (values.version !== version || !theme) return undefined;
  const custom = values.palette === customPalette;
  if (!custom && values.color !== 0) return undefined;
  const options = themeOptions[theme.id];
  const loadout = {
    theme: theme.id,
    palette: custom ? "custom" : theme.palettes[values.palette]?.id,
    ...(custom && { color: `#${values.color.toString(16).padStart(6, "0")}` }),
    mode: modes[values.mode],
    titleFont: options.titleFonts[values.titleFont],
    baseFont: options.baseFonts[values.baseFont],
    icons: iconPackages[values.icons]?.id,
    corners: corners[values.corners]?.id,
    textSize: textSizes[values.textSize],
  } as Loadout;
  return isLoadout(loadout) ? loadout : undefined;
}
