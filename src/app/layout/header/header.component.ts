import { Component } from '@angular/core';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { SwitchThemeComponent } from '../../shared/components/switch-theme/switch-theme.component';

@Component({
	imports: [
		LogoComponent,
		SwitchThemeComponent
	],
	selector: 'nth-header',
	styleUrl: './header.component.css',
	templateUrl: './header.component.html',
})
export class HeaderComponent {
}
