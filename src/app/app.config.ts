import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, LOCALE_ID } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { withInMemoryScrolling } from '@angular/router';
import { provideOptimus } from '@openng/optimus-ui/config';
import { NathandevPreset } from './core/theme/nathandev-preset';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';

import { routes } from './app.routes';

registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
	providers: [
		provideBrowserGlobalErrorListeners(),
		provideZoneChangeDetection({ eventCoalescing: true }),
		provideRouter(
			routes,
			withInMemoryScrolling({
				scrollPositionRestoration: 'top',
				anchorScrolling: 'enabled',
			}),
		),
		provideHttpClient(withXhr()),
		provideOptimus({
            theme: {
                preset: NathandevPreset,
				options: {
					darkModeSelector: '.dark',
				}
            }
        }),
		{ provide: LOCALE_ID, useValue: 'fr-FR' },
	]
};
