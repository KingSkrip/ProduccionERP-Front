import { Directive, input, output } from '@angular/core';

/**
 * Se pone en el overlay/backdrop de un modal.
 * Por defecto NO cierra al hacer clic fuera; solo si closeOnBackdrop es true.
 */
@Directive({
    selector: '[modalBackdrop]',
    standalone: true,
    host: { '(click)': 'onClick($event)' },
})
export class ModalBackdropDirective {
    readonly closeOnBackdrop = input(false);
    readonly backdropClick = output<void>();

    onClick(event: MouseEvent): void {
        // solo cuenta el clic directo en el backdrop, no en el panel
        if (event.target !== event.currentTarget) return;
        if (this.closeOnBackdrop()) this.backdropClick.emit();
    }
}