import { config as wdioDefaults } from 'wdio-mediawiki/wdio-defaults.conf.js';

export const config = { ...wdioDefaults,
	specs: [ 'tests/specs/**/*.js' ],
	mochaOpts: {
		...wdioDefaults.mochaOpts,
		retries: 0
	}
};
