import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, LOCALE_ID } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withXhr, withInterceptors } from '@angular/common/http';
import { withInMemoryScrolling } from '@angular/router';
import { provideOptimus } from '@openng/optimus-ui/config';
import { NathandevPreset } from './core/theme/nathandev-preset';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';

import { languageInterceptor } from './core/interceptors/language.interceptor'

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
		provideHttpClient(
			withXhr(),
			// withInterceptors([
			// 	languageInterceptor
			// ])
		),
		provideOptimus({
            theme: {
                preset: NathandevPreset,
				options: {
					prefix: 'nth',
					darkModeSelector: '[data-theme="dark"]',
					cssLayer: false
				}
            }
        }),
		{ provide: LOCALE_ID, useValue: 'fr-FR' },
	]
};
