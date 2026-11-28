import { Component, input } from '@angular/core';
import { NgClass } from '@angular/common';
import { sizes } from '../../types/sizes.types';


@Component({
	imports: [
		NgClass
	],
	selector: 'nth-logo',
	styleUrl: './logo.component.css',
	templateUrl: './logo.component.html',
})
export class LogoComponent {
	initial = input.required<string>()
	size = input<sizes>('xlarge')
	hasLabel = input<boolean>(true)
	label = input.required<string>()
}
