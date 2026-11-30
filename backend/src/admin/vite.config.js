const { mergeConfig } = require('vite');

module.exports = (config) => {
  // Important: always return the modified config
  return mergeConfig(config, {
    server: {
      allowedHosts: [
	'api.messe-basse-production.com',
      ]
    },
    resolve: {
      alias: {
        '@': '/src',
      },
    },
  });
};
