import { config as baseConfig } from './wdio.conf.js';

const base = baseConfig.capabilities[ 0 ];

export const config = {
	...baseConfig,
	user: process.env.BROWSERSTACK_USERNAME,
	key: process.env.BROWSERSTACK_ACCESS_KEY,
	hostname: 'hub.browserstack.com',
	// BrowserStack Local tunnel is needed to reach the MediaWiki on localhost
	services: [
		[ 'browserstack', {
			browserstackLocal: true,
			testObservability: true,
			testObservabilityOptions: {
				projectName: 'mediawiki-e2e',
				buildName: 'mediawiki-e2e-build'
			}
		} ]
	],
	maxInstances: 1,
	capabilities: [ {
		'mw:user': base[ 'mw:user' ],
		'mw:pwd': base[ 'mw:pwd' ],
		'mw:screenshotPath': base[ 'mw:screenshotPath' ],
		'mw:width': base[ 'mw:width' ],
		'mw:height': base[ 'mw:height' ],
		browserName: 'chrome',
		'wdio:enforceWebDriverClassic': true,
		'bstack:options': {
			os: 'Windows',
			osVersion: '10',
			browserVersion: 'latest',
			local: true
		}
	} ]
};
