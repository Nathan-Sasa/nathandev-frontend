import { Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { AppInfo } from '../../../shared/utils/app.info';
import { HeroComponent } from '../components/hero/hero.component';
import { IHeroContent } from '../models/hero.model';
import { HomePageService } from '../service/home-page.service';
import { catchError, of, takeUntil, tap } from 'rxjs';
import { LanguageService } from '../../../core/i18n/language.service';
import { toSignal } from '@angular/core/rxjs-interop'
import { AboutComponent } from '../../about/page/about.component';

@Component({
 	imports: [
        HeroComponent,
        AboutComponent
    ],
    selector: 'nth-home',
    styleUrl: './home.component.css',
    templateUrl: './home.component.html',
})
export class HomeComponent {

    private readonly destroyRef = inject(DestroyRef)

    private readonly homePageService = inject(HomePageService)
    private readonly i18n = inject(LanguageService)

	readonly appInfo = AppInfo 

    protected loading = signal<boolean>(true)
    protected apiError = signal<boolean>(false)

    defaultHeroValues = signal<IHeroContent>(<IHeroContent>{})
    
    heroContent = 
        toSignal(this.homePageService.getHeroResource()
            .pipe(
                tap(() =>{
                    this.loading.set(false)
                    this.apiError.set(false)
                }),
                catchError((err) => {
                    this.apiError.set(true)
                    this.loading.set(false)
                    console.log('load hero resource error : ', this.apiError(), err)
                    return of(null)
                })
            ), {initialValue: this.defaultHeroValues()})
    
    constructor() {
        effect(() => {
            this.defaultHeroValues.set({
                bio: {
                    name: 'BIKUTA',
                    lastName: 'SASA',
                    fullName: 'Jonathan BIKUTA SASA',
                    pseudo: 'Nathandev',
                    salutation: this.i18n.translations().hero.greeting,
                    status: this.i18n.translations().hero.status,
                    bio: this.i18n.translations().hero.description,
                    title: this.i18n.translations().hero.role,
                    avatar: '/assets/images/avatar/avatar.png'
                } ,
                technologies: [],
                media: [
                    {
                        name: 'facebook',
                        userName: 'Nathan Biks Sasa',
                        link: 'https://facebook.com/uf/nathan-sasa',
                        icon: 'pi pi-facebook'
                    },
                    {
                        name: 'github',
                        userName: 'Nathan-Sasa',
                        link: 'https://github.com/Nathan-Sasa',
                        icon: 'pi pi-github'
                    },
                    {
                        name: 'linkedin',
                        userName: 'Jonathan Bikuta Sasa',
                        link: 'https://linkedin/in/jonathan-bikuta-sasa',
                        icon: 'pi pi-linkedin'
                    }
                ]
            })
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

