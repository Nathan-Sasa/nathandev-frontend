import { Component, input } from '@angular/core';
import { IHeroContent } from '../../models/hero.model';

@Component({
    imports: [],
    selector: 'nth-hero',
    styleUrl: './hero.component.css',
    templateUrl: './hero.component.html',
})
export class HeroComponent {
	heroContent = input.required<IHeroContent>()
}
