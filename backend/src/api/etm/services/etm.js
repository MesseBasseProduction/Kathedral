'use strict';

/**
 * etm service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::etm.etm');
