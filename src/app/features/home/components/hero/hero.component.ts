import { Component, computed, inject, input } from '@angular/core';
import { IHeroContent } from '../../models/hero.model';
import { LanguageService } from '../../../../core/i18n/language.service'

import { Button, ButtonDirective } from '@openng/optimus-ui/button';
import { TextWriterDirective } from '../../../../shared/directives/textwriter.directive';

@Component({
    imports: [
    Button,
    ButtonDirective,
    TextWriterDirective
],
    selector: 'nth-hero',
    styleUrl: './hero.component.css',
    templateUrl: './hero.component.html',
})
export class HeroComponent {

    // readonly i18n = inject(LanguageService)

	heroContent = input.required<IHeroContent | null>() 
    loading = input.required<boolean>()

    protected loadingSet = computed<boolean>(() => {
        return this.loading()
    })

    getLoading(value: boolean): void {
        console.log('loading set value : ', value)
    }
}
