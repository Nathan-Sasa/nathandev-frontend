import { Directive, ElementRef, EventEmitter, Input, AfterViewInit, HostListener, OnChanges, OnDestroy, Output, SimpleChanges} from '@angular/core';

@Directive({
  selector: '[nthTextWriter]'
})
export class TextWriterDirective implements AfterViewInit, OnChanges, OnDestroy {

	@Input() words: string[] = []
	
	// vitesse d'écriture et supression
	@Input() typeSpeed = 120
	@Input() deleteSpeed = 70
	// @Input() period: number = 2000

	// pause
	@Input() wordDelay = 1500
	@Input() betweenDelay = 500
	
	@Input() pauseOnHover = true

	@Output() typingStateChange = new EventEmitter<boolean>();
	

	private txt = ''
	private loopNum = 0
	private isDeleting = false
	private paused = false
	private isTyping = false;
  	private timerId?: ReturnType<typeof setTimeout>;

	constructor(
		private el: ElementRef<HTMLElement>
	) { }


	ngAfterViewInit(): void {
		if(this.words.length > 0){
			this.tick()
		}
	}

	ngOnChanges(changes: SimpleChanges): void {
		if (changes['words']) {
			clearTimeout(this.timerId);
			this.txt = '';
			this.loopNum = 0;
			this.isDeleting = false;
			this.emitState(false);

			if (this.words && this.words.length > 0) {
				this.tick();
			}
		}
	}

	@HostListener('mouseenter')
	onEnter(){
		if(this.pauseOnHover) this.paused = true
		this.emitState(false);
	}

	@HostListener('mouseleave')
	onLeave(){
		if(this.pauseOnHover && this.paused){
			this.paused = false
			this.tick()
		}
	}

	private emitState(state: boolean): void {
		if (this.isTyping !== state) {
		this.isTyping = state;
		this.typingStateChange.emit(state);
		}
	}


	private tick(): void{
		if(this.paused) return

		const i = this.loopNum % this.words.length
		const fullTxt = this.words[i]

		this.txt = this.isDeleting
			? fullTxt.substring(0, this.txt.length - 1)
			: fullTxt.substring(0, this.txt.length + 1)
		
		this.el.nativeElement.innerHTML = `<span class="wrap">${this.txt}</span>`

		this.emitState(!this.isDeleting);

		let delay = this.isDeleting ? this.deleteSpeed : this.typeSpeed

		if(!this.isDeleting && this.txt === fullTxt){
			this.emitState(false);
			delay = this.wordDelay
			this.isDeleting = true

		}else if(this.isDeleting && this.txt === ''){
			this.emitState(false);
			this.isDeleting = false
			this.loopNum++
			delay = this.betweenDelay
		}

		setTimeout(() => this.tick(), delay)
	}

	ngOnDestroy(): void {
		clearTimeout(this.timerId);
		this.emitState(false);
	}
}
	
	
	
	
	
// let delta = 2 - Math.random() * 100
			// if(this.isDeleting) delta /=2
	
			// if(!this.isDeleting && this.txt === fullTxt){
			// 	delta = this.period
			// 	this.isDeleting = true
	
			// }else if(this.isDeleting && this.txt === ''){
			// 	this.isDeleting = false
			// 	this.loopNum++
			// 	delta = 500
			// }
	
			// setTimeout(() => this.tick(), delta)
