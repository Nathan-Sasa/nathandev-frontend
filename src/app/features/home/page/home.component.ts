import { Component, signal } from '@angular/core';
import { AppInfo } from '../../../shared/utils/app.info';
import { HeroComponent } from '../components/hero/hero.component';
import { IHeroContent } from '../models/hero.model';

@Component({
 	imports: [
        HeroComponent
    ],
    selector: 'nth-home',
    styleUrl: './home.component.css',
    templateUrl: './home.component.html',
})
export class HomeComponent {

	readonly appInfo = AppInfo 

    heroContent = signal<IHeroContent>(<IHeroContent>{})

    constructor() {
        this.heroContent.set({
            avatar: '/assets/images/avatar/avatar.png',
            firstName: 'Jonathan',
            lastName: 'BIKUTA',
            fullName: 'Jonathan BIKUTA SASA',
            pseudo: 'Nathandev',
            salutation: 'Bonjour, je suis ',
            status: 'Disponible pour opportunités',
            title: 'Développeur frontend',
            tools: [
                {
                    name: 'Angular',
                    logo: '',
                    color: 'pink-600'
                }
            ],
            media: [
                {
                    name: 'linkedIn',
                    logo: 'pi pi-linkedin',
                    link: ''
                }
            ],
            description: 'Je conçois des applications web modernes, avec une attention particulière portée à l\'expérience utilisateur et à la qualité du code.'
        })
    }
}

