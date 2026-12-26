import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { hasLocation } from './photoMetadata';

const GPS_TAG = 0x8825;
const ORIENTATION_TAG = 0x0112;

function exifWith({ tags, littleEndian }: { tags: number[]; littleEndian: boolean }): Buffer {
  const tiff = Buffer.alloc(10 + tags.length * 12);
  const write16 = (value: number, offset: number) =>
    littleEndian ? tiff.writeUInt16LE(value, offset) : tiff.writeUInt16BE(value, offset);
  tiff.write(littleEndian ? 'II' : 'MM', 0, 'latin1');
  write16(42, 2);
  if (littleEndian) {
    tiff.writeUInt32LE(8, 4);
  } else {
    tiff.writeUInt32BE(8, 4);
  }
  write16(tags.length, 8);
  tags.forEach((tag, index) => write16(tag, 10 + index * 12));
  return Buffer.concat([Buffer.from('Exif\0\0', 'latin1'), tiff]);
}

describe('hasLocation', () => {
  it.each([true, false])('finds a GPS tag (little endian: %s)', (littleEndian) => {
    expect(hasLocation(exifWith({ tags: [ORIENTATION_TAG, GPS_TAG], littleEndian }))).toBe(true);
  });

  it.each([true, false])('accepts Exif without a GPS tag (little endian: %s)', (littleEndian) => {
    expect(hasLocation(exifWith({ tags: [ORIENTATION_TAG], littleEndian }))).toBe(false);
  });

  it('finds a location in a second picture appended to the file', () => {
    const clean = exifWith({ tags: [ORIENTATION_TAG], littleEndian: false });
    const located = exifWith({ tags: [GPS_TAG], littleEndian: false });

    expect(hasLocation(Buffer.concat([clean, located]))).toBe(true);
  });

  it('finds a location written as XMP', () => {
    expect(hasLocation(Buffer.from('<rdf:Description exif:GPSLatitude="43,39.2N"/>'))).toBe(true);
  });

  it('accepts a file with cut-off Exif', () => {
    expect(hasLocation(Buffer.from('Exif\0\0MM', 'latin1'))).toBe(false);
  });
});

// the repo is public, so a photo must never show where it was taken
describe('published photos', () => {
  const folder = path.join(process.cwd(), 'public', 'photos');
  const files = fs.readdirSync(folder).filter((file) => !file.startsWith('.'));

  it.each(files)('%s is a .jpg without a location', (file) => {
    // other formats store the location differently and are not checked by hasLocation
    expect(file).toMatch(/\.jpg$/);
    expect(hasLocation(fs.readFileSync(path.join(folder, file)))).toBe(false);
  });
});
