import { Component, inject } from '@angular/core';
import { LanguageService, AppLanguage } from'../../../core/i18n/language.service'

import { Button } from '@openng/optimus-ui/button'

@Component({
    imports: [
        Button
    ],
    selector: 'nth-switch-language',
    styleUrl: './switch-language.component.css',
    templateUrl: './switch-language.component.html',
})
export class SwitchLanguageComponent {

    readonly languageService = inject(LanguageService);

    onLanguageChange(event: Event): void {
        const select = event.target as HTMLSelectElement;
        const language = select.value as AppLanguage;

        this.languageService.setLanguage(language);
    }
}
