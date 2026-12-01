module.exports = ({ env }) => ({
	'strapi-v5-plugin-populate-deep': {
		config: {
			defaultDepth: 3,
		},
	},
	upload: {
		config: {
			sizeLimit: 100 * 1024 * 1024, // 100 MB
		},
	},
});

