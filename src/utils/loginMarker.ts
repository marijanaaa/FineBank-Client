const markerName = 'finebank-logged-in';
const keepSignedInSeconds = 7 * 24 * 60 * 60;

const writeMarker = (attributes: string) => {
  document.cookie = `${markerName}=1; path=/; secure; samesite=strict${attributes}`;
};

export const setLoginMarker = (keepSignedIn: boolean) =>
  writeMarker(keepSignedIn ? `; max-age=${keepSignedInSeconds}` : '');

export const clearLoginMarker = () => writeMarker('; max-age=0');

export const hasLoginMarker = () =>
  document.cookie.split('; ').includes(`${markerName}=1`);
