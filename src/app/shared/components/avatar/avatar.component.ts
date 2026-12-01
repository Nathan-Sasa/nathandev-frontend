import {
	Component,
	ElementRef,
	ViewChild,
	AfterViewInit,
	OnDestroy,
	NgZone,
	signal,
	inject,
	input
} from '@angular/core';

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

@Component({
	imports: [],
	selector: 'nth-avatar',
	styleUrl: './avatar.component.css',
	templateUrl: './avatar.component.html',
})
export class AvatarComponent implements AfterViewInit, OnDestroy {

	@ViewChild('canvasContainer', { static: true }) containerRef!: ElementRef<HTMLDivElement>;

	private ngZone = inject(NgZone);

	// Contrôle l'animation de la bouche (à relier à votre directive typing)
	isSpeaking = input(true);

	private scene!: THREE.Scene;
	private camera!: THREE.PerspectiveCamera;
	private renderer!: THREE.WebGLRenderer;
	private animationFrameId = 0;

	// Références internes du modèle 3D
	private headMesh?: THREE.SkinnedMesh;
	private jawOpenIndex?: number;
	private neckBone?: THREE.Object3D;
	private spineBone?: THREE.Object3D;

	// Coordonnées normalisées de la souris (-1 à 1)
	private mouse = { x: 0, y: 0 };

	ngAfterViewInit(): void {
		this.initScene();
		this.loadAvatar();
		this.bindEvents();

		// Boucle de rendu exécutée hors d'Angular pour des performances maximales
		this.ngZone.runOutsideAngular(() => {
			this.animate();
		});
	}

  private initScene(): void {
		const container = this.containerRef.nativeElement;
		const width = container.clientWidth || 400;
		const height = container.clientHeight || 500;

		this.scene = new THREE.Scene();

		// Caméra cadrée sur le haut du corps (buste + tête)
		this.camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
		this.camera.position.set(0, 1.55, 1.3);

		// Fond transparent (alpha: true) pour s'intégrer à votre design
		this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
		this.renderer.setSize(width, height);
		this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		this.renderer.outputColorSpace = THREE.SRGBColorSpace;
		container.appendChild(this.renderer.domElement);

    	// Éclairage studio doux
		const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
		this.scene.add(ambientLight);

    	const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
		dirLight.position.set(1.5, 2.5, 2);
		this.scene.add(dirLight);
	}

	private loadAvatar(): void {
		const loader = new GLTFLoader();
		loader.load('assets/models/avatar.glb', (gltf) => {
			const model = gltf.scene;
			this.scene.add(model);

			// Parcours du modèle pour trouver la tête (morph targets) et les os (bones)
			model.traverse((child) => {
				if ((child as THREE.SkinnedMesh).isSkinnedMesh) {
					const mesh = child as THREE.SkinnedMesh;
					// console.log('Blendshapes :', mesh)
					console.log('Nom du mesh :', mesh.name, 'Blendshapes :', mesh.morphTargetDictionary)

					if (mesh.morphTargetDictionary && 'jawOpen' in mesh.morphTargetDictionary) {

						console.log('Blendshapes :', Object.keys(mesh.morphTargetDictionary));

						const mouthKey = ['jawOpen', 'viseme_aa', 'mouthOpen'].find(
							(k) => k in mesh.morphTargetDictionary!
						);
						if (mouthKey) {
							this.headMesh = mesh;
							this.jawOpenIndex = mesh.morphTargetDictionary[mouthKey];
						}

						// this.headMesh = mesh;
						// this.jawOpenIndex = mesh.morphTargetDictionary['jawOpen'];
					}
				}
				if (child.name === 'Neck') this.neckBone = child;
				if (child.name === 'Neck') child.rotation.x = 1.0;

				if (child.name === 'Spine1') this.spineBone = child;

				// if (child.name === 'LeftArm') child.rotation.z = -1.0;
				// if (child.name === 'LeftArm') child.rotation.y = -1.9;
				// if (child.name === 'LeftArm') child.rotation.x = -0.5;

				if (child.name === 'RightArm') child.rotation.z = -1.0;
				if (child.name === 'RightArm') child.rotation.y = -1.5;
				if (child.name === 'RightArm') child.rotation.x = -0.1;
				
				if (child.name === 'RightArm') child.rotation.z = -1.0;
				if (child.name === 'RightArm') child.rotation.y = -1.5;
				if (child.name === 'RightArm') child.rotation.x = -0.1;

				if (child.name === 'LeftForeArm') child.rotation.z = -0.15;
    			if (child.name === 'RightForeArm') child.rotation.z = -0.15;
			});
		});
	}

	private bindEvents(): void {
		this.ngZone.runOutsideAngular(() => {
			window.addEventListener('mousemove', this.onMouseMove);
			window.addEventListener('resize', this.onResize);
		});
	}

	private onMouseMove = (event: MouseEvent): void => {
		this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
		this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
	};

  	private onResize = (): void => {
		const container = this.containerRef.nativeElement;

		if (!container) return;
		const width = container.clientWidth;
		const height = container.clientHeight;

		this.camera.aspect = width / height;

		// postion camera (axe x, axe y, axe z)
		this.camera.position.set(0, 1.55, 1.9);
		this.camera.lookAt(0, 1.50, 0);

		this.camera.updateProjectionMatrix();
		this.renderer.setSize(width, height);
  	};

	private animate = (): void => {
		this.animationFrameId = requestAnimationFrame(this.animate);

    	// 1. Animation de la bouche quand il parle
		if (this.headMesh && this.jawOpenIndex !== undefined && this.headMesh.morphTargetInfluences) {
			if (this.isSpeaking()) {
				const time = performance.now() * 0.015;
				// Mouvement fluide simulant la parole
				const mouthValue = Math.abs(Math.sin(time)) * 0.55 + Math.random() * 0.15;
				this.headMesh.morphTargetInfluences[this.jawOpenIndex] = mouthValue;
			} else {
				// Fermeture progressive de la bouche
				this.headMesh.morphTargetInfluences[this.jawOpenIndex] *= 0.85;
			}
		}

		// 2. Suivi doux de la souris (tête et buste)
		if (this.neckBone) {
			this.neckBone.rotation.y = THREE.MathUtils.lerp(
				this.neckBone.rotation.y,
				this.mouse.x * 0.35,
				0.08
			);
			this.neckBone.rotation.x = THREE.MathUtils.lerp(
				this.neckBone.rotation.x,
				-this.mouse.y * 0.9,
				0.08
			);
		}

		if (this.spineBone) {
			this.spineBone.rotation.y = THREE.MathUtils.lerp(
				this.spineBone.rotation.y,
				this.mouse.x * 0.15,
				0.05
			);
		}

		this.renderer.render(this.scene, this.camera);
	};

	ngOnDestroy(): void {
		cancelAnimationFrame(this.animationFrameId);
		window.removeEventListener('mousemove', this.onMouseMove);
		window.removeEventListener('resize', this.onResize);
		this.renderer?.dispose();
	}

}
