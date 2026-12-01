import { Component, effect, inject, input, signal } from '@angular/core';
import { ThemeAppService, AppTheme } from '../../../core/theme/themeApp.service';
import { LanguageService } from '../../../core/i18n/language.service'

import { Button } from '@openng/optimus-ui/button'

@Component({
    imports: [
		Button
	],
    selector: 'nth-switch-theme',
    styleUrl: './switch-theme.component.css',
    templateUrl: './switch-theme.component.html',
})
export class SwitchThemeComponent {

    readonly i18n = inject(LanguageService)
	themeAppService = inject(ThemeAppService)
	appTheme = AppTheme

	icon: string = 'pi pi-desktop'
	themeNumber: number = 1

	hasText = input<boolean>(true)
	text = signal<string>(this.i18n.translations().config.mode.system)

	constructor() {
		effect(() => {
            const currentProvideTheme = this.themeAppService.themeDisplay()
            switch(currentProvideTheme){
                case this.appTheme.Light:
                    this.toggleTheme('Light')
                    break
                case this.appTheme.Dark:
                    this.toggleTheme('Dark')
                    break
                case this.appTheme.System:
                    this.toggleTheme('System')
                    break
                }
        })
	}

	toggleTheme(mode: string) {
        switch(mode){
            case 'Light':
                this.themeAppService.setLightTheme()
                this.themeNumber = 2
                this.icon = 'pi pi-sun'
				this.text.set(this.i18n.translations().config.mode.light)
                break
            case 'Dark':
                this.themeAppService.setDarkTheme()
                this.themeNumber = 3
                this.icon = 'pi pi-moon'
				this.text.set(this.i18n.translations().config.mode.dark)
                break
            case 'System':
                this.themeAppService.setSystemTheme()
                this.themeNumber = 1
                this.icon = 'pi pi-desktop'
				this.text.set(this.i18n.translations().config.mode.system)
                break
            default :
                this.themeAppService.setSystemTheme()
                this.themeNumber = 1
                this.icon = 'pi pi-desktop'
				this.text.set(this.i18n.translations().config.mode.system)
                break
        }
    }

	changeMode(){
        switch(this.themeNumber){
            case 1:
                this.toggleTheme('Light')
                break
            case 2:
                this.toggleTheme('Dark')
                break
            case 3:
                this.toggleTheme('System')
                break  
        }
    }
}
