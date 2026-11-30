import { Component, inject, input } from '@angular/core';
import { IHeroContent } from '../../models/hero.model';
import { LanguageService } from '../../../../core/i18n/language.service'

import { Button } from '@openng/optimus-ui/button';

@Component({
    imports: [
        Button
    ],
    selector: 'nth-hero',
    styleUrl: './hero.component.css',
    templateUrl: './hero.component.html',
})
export class HeroComponent {

    // readonly i18n = inject(LanguageService)

	heroContent = input.required<IHeroContent>() 
    loading = input.required<boolean>()
}
