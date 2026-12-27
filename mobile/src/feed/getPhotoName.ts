// the address holds a hash of the picture, so a changed picture gets a new file name
export const getPhotoName = (url: string) => url.split('/').slice(-2).join('-');
