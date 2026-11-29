import { computed, inject, Service, signal } from '@angular/core'
import { translations } from './translations'
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

export type AppLanguage = 'fr' | 'en';

@Service()
export class LanguageService {

    private readonly document = inject(DOCUMENT);
    private readonly platformId = inject(PLATFORM_ID);

    private readonly _language = signal<AppLanguage>(
        this.detectInitialLanguage()
    );

    readonly language = this._language.asReadonly();

    readonly translations = computed(
        () => translations[this._language()]
    );

    setLanguage(language: AppLanguage): void {
        this._language.set(language);

        if (!isPlatformBrowser(this.platformId)) {
            return;
        }

        try {
            this.document.defaultView?.localStorage.setItem(
                'app-language',
                language
            );
        } catch {
            // Le stockage peut être indisponible.
        }
    }

    private detectInitialLanguage(): AppLanguage {

        if (!isPlatformBrowser(this.platformId)) {
            return 'fr';
        }

        try {
            const savedLanguage = this.document.defaultView?.localStorage.getItem('app-language');

            if (savedLanguage === 'fr' || savedLanguage === 'en') {
                return savedLanguage;
            }
        } catch {
            // On utilisera la langue du navigateur.
        }

        const browserLanguages = this.document.defaultView?.navigator.languages ?? ['fr'];

        const supportedLanguage = browserLanguages.find(language =>
            language.toLowerCase().startsWith('fr') ||
            language.toLowerCase().startsWith('en')
        );

        return supportedLanguage?.toLowerCase().startsWith('en')
            ? 'en'
            : 'fr';
    }
}