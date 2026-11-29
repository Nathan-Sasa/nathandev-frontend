import { Component, DestroyRef, inject, signal } from '@angular/core';
import { AppInfo } from '../../../shared/utils/app.info';
import { HeroComponent } from '../components/hero/hero.component';
import { IHeroContent } from '../models/hero.model';
import { HomePageService } from '../service/home-page.service';
import { takeUntil } from 'rxjs';

@Component({
 	imports: [
        HeroComponent
    ],
    selector: 'nth-home',
    styleUrl: './home.component.css',
    templateUrl: './home.component.html',
})
export class HomeComponent {

    private readonly destroyRef = inject(DestroyRef)

    private readonly homePageService = inject(HomePageService)

	readonly appInfo = AppInfo 

    heroContent = signal<IHeroContent>(<IHeroContent>{})

    constructor() {
        this.loadHeroResource()
        this.heroContent.set({
            avatar: '/assets/images/avatar/avatar.png',
            firstName: 'Jonathan',
            lastName: 'BIKUTA',
            fullName: 'Jonathan BIKUTA SASA',
            pseudo: 'Nathandev',
            salutation: 'Bonjour, je suis ',
            status: 'Disponible pour opportunités',
            title: 'Développeur Web',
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

    loadHeroResource(): void {
        this.homePageService
            .getHeroResource()
            .subscribe({
                next: (res) => {
                    console.log('Home page resource : ',res)
                },
                error: (err) => {
                    console.log('Home page error : ', err)
                }
            })
    }
}

