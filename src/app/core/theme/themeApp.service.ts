
import {
  Injectable,
  signal,
  computed,
  PLATFORM_ID,
  inject,
  DestroyRef
} from '@angular/core';

import { isPlatformBrowser, DOCUMENT } from '@angular/common';

export enum AppTheme {
  Light = 'light',
  Dark = 'dark',
  System = 'system'
}

@Injectable({
  providedIn: 'root'
})
export class ThemeAppService {

    private readonly localStorageKey = 'theme-preference';

    private readonly platformId = inject(PLATFORM_ID);
    private readonly document = inject(DOCUMENT);
    private readonly destroyRef = inject(DestroyRef);

    // Préférence choisie par l'utilisateur
    private readonly _currentThemePreference = signal<AppTheme>(
        AppTheme.System
    );

    // Préférence actuelle du système d'exploitation
    private readonly _systemPrefersDark = signal(false);

    // Préférence exposée en lecture seule
    readonly themeDisplay = this._currentThemePreference.asReadonly();

    // Thème réellement appliqué à l'application
    readonly actualTheme = computed<AppTheme>(() => {
        const preference = this._currentThemePreference();

        if (preference === AppTheme.Dark) {
            return AppTheme.Dark;
        }

        if (preference === AppTheme.Light) {
            return AppTheme.Light;
        }

        return this._systemPrefersDark()
        ? AppTheme.Dark
        : AppTheme.Light;
    });

    // État booléen pratique pour les composants
    readonly isDark = computed(
        () => this.actualTheme() === AppTheme.Dark
    );

    constructor() {
        if (isPlatformBrowser(this.platformId)) {
            this.initializeTheme();
            this.listenToSystemTheme();
        }
    }

    // Initialisation du thème
    private initializeTheme(): void {
        const storagePreference = this.getStoredPreference();

        this._currentThemePreference.set(
            storagePreference ?? AppTheme.System
        );

        const window = this.document.defaultView;

        if (window) {
            this._systemPrefersDark.set(
                window.matchMedia('(prefers-color-scheme: dark)').matches
            );
        }

        this.applyTheme();
    }

    // Récupération sécurisée de la préférence enregistrée
    private getStoredPreference(): AppTheme | null {
        try {
            const stored = this.document.defaultView
                ?.localStorage.getItem(this.localStorageKey);

            if (stored && Object.values(AppTheme).includes(stored as AppTheme)) {
                return stored as AppTheme;
            }
        } catch {
            // localStorage peut être indisponible selon le navigateur
        }

        return null;
    }

    // Application du thème sur l'élément HTML
    private applyTheme(): void {
        if (!isPlatformBrowser(this.platformId)) return;

        this.document.documentElement.setAttribute(
            'data-theme',
            this.actualTheme()
        );
        this.document.documentElement.classList.remove(...Object.values(AppTheme));
        this.document.documentElement.classList.add(this.actualTheme());
    }

    // Écoute des changements de préférence système
    private listenToSystemTheme(): void {
        const window = this.document.defaultView;

        if (!window) return;

        const mediaQuery = window.matchMedia(
            '(prefers-color-scheme: dark)'
        );

        const listener = (event: MediaQueryListEvent): void => {
            this._systemPrefersDark.set(event.matches);

            if (this.themeDisplay() === AppTheme.System) {
                this.applyTheme();
            }
        };

        mediaQuery.addEventListener('change', listener);

        // Nettoyage de l'écouteur à la destruction du service
        this.destroyRef.onDestroy(() => {
            mediaQuery.removeEventListener('change', listener);
        });
    }

    // Méthodes publiques de changement de thème
    setLightTheme(): void {
        this.setTheme(AppTheme.Light);
    }

    setDarkTheme(): void {
        this.setTheme(AppTheme.Dark);
    }

    setSystemTheme(): void {
        this.setTheme(AppTheme.System);
    }

    private setTheme(preference: AppTheme): void {
        if (!isPlatformBrowser(this.platformId)) return;

        this._currentThemePreference.set(preference);

        try {
            this.document.defaultView?.localStorage.setItem(
                this.localStorageKey,
                preference
            );
        } catch {
            // L'application continue même si le stockage est indisponible
        }

        this.applyTheme();
    }
}
