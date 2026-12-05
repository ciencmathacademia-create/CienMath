/** Configuración del cliente. */
export const BACKEND_URL = 'https://script.google.com/macros/s/AKfycbwZq8RYbBILbqdMDZfeT7HEvlgA2VUAkNi3CzJhZSxSghiRQ0VLqeIGvvErTmzzM1uA/exec';

export const GOOGLE_CLIENT_ID = '169513427544-17h3jj6rbd9b9g7cqg6t72798bm92tqu.apps.googleusercontent.com';

export const backendEnabled = () => /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(BACKEND_URL);

export const staffLoginEnabled = () => backendEnabled() && /^[0-9]+-[a-z0-9_-]+\.apps\.googleusercontent\.com$/.test(GOOGLE_CLIENT_ID);