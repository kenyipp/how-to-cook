const EXIF_HEADER = Buffer.from('Exif\0\0', 'latin1');
const GPS_IFD_TAG = 0x8825;
// the location as XMP writes it, e.g. `exif:GPSLatitude`
const XMP_LOCATION = /GPSL(?:atitude|ongitude)/;

function hasGpsTag(tiff: Buffer): boolean {
  if (tiff.length < 8) {
    return false;
  }
  const littleEndian = tiff.toString('latin1', 0, 2) === 'II';
  const readUInt16 = (offset: number) => (littleEndian ? tiff.readUInt16LE(offset) : tiff.readUInt16BE(offset));
  const directory = littleEndian ? tiff.readUInt32LE(4) : tiff.readUInt32BE(4);
  if (directory + 2 > tiff.length) {
    return false;
  }

  const entryCount = readUInt16(directory);
  for (let index = 0; index < entryCount; index += 1) {
    const entry = directory + 2 + index * 12;
    if (entry + 12 > tiff.length) {
      return false;
    }
    if (readUInt16(entry) === GPS_IFD_TAG) {
      return true;
    }
  }
  return false;
}

/**
 *
 * The whole file is searched, not only the first Exif block, because phones
 * append further pictures to a JPEG and each one can carry its own location.
 *
 */
export function hasLocation(photo: Buffer): boolean {
  if (XMP_LOCATION.test(photo.toString('latin1'))) {
    return true;
  }

  let start = photo.indexOf(EXIF_HEADER);
  while (start !== -1) {
    const tiffStart = start + EXIF_HEADER.length;
    if (hasGpsTag(photo.subarray(tiffStart))) {
      return true;
    }
    start = photo.indexOf(EXIF_HEADER, tiffStart);
  }
  return false;
}
