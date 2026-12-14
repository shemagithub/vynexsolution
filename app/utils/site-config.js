import config from '~/config.json';

function pickDefined(value, fallback) {
  if (value === undefined || value === null || value === '') return fallback;
  return value;
}

/**
 * Merge API/CMS settings with frontend brand defaults.
 * Contact identity + logos from config.json always win so EMBEDIXE details stay locked.
 */
export function mergeSiteConfig(remote = {}) {
  return {
    ...config,
    ...remote,
    name: config.name,
    email: config.email,
    phone: config.phone,
    whatsapp: config.whatsapp,
    instagram: config.instagram,
    logoLight: config.logoLight,
    logoDark: config.logoDark,
    favicon: config.favicon,
    appleTouchIcon: config.appleTouchIcon,
    disciplines: config.disciplines?.length
      ? config.disciplines
      : remote.disciplines?.length
        ? remote.disciplines
        : config.disciplines,
    location: pickDefined(remote.location, config.location),
    url: pickDefined(remote.url, config.url),
    role: pickDefined(remote.role, config.role),
  };
}
