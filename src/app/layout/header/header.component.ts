import { Component } from '@angular/core';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { SwitchThemeComponent } from '../../shared/components/switch-theme/switch-theme.component';
import { SwitchLanguageComponent } from '../../shared/components/switch-language/switch-language.component'

@Component({
	imports: [
		LogoComponent,
		SwitchThemeComponent,
		SwitchLanguageComponent
	],
	selector: 'nth-header',
	styleUrl: './header.component.css',
	templateUrl: './header.component.html',
})
export class HeaderComponent {
}
