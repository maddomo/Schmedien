import { Directive, EventEmitter, HostListener, Output } from '@angular/core';

/**
 * Directive um langes gedrückthalten auf Elemente zu erkennen.
 *
 * Gibt das Ereignis „LongPress“ aus, wenn der Benutzer das Element
 * mindestens 600 Millisekunden lang auf das Element drückt, entweder mit
 * Maus oder Touch-Eingabe
 *
 * Benutzung:
 * ```
 * <button appLongPress (longPress)="onLongPress()">Press me</button>
 * ```
 *
 * @event longPress - Wird ausgegeben, wenn ein langer Druck erkannt wird.
 */
@Directive({
  selector: '[appLongPress]',
})
export class LongPressDirective {
  @Output() longPress = new EventEmitter<void>();
  private timeoutId: any;

  @HostListener('touchstart')
  @HostListener('mousedown')
  onPressStart() {
    this.timeoutId = setTimeout(() => {
      this.longPress.emit();
    }, 600); // 600 ms long press
  }

  @HostListener('touchend')
  @HostListener('mouseup')
  @HostListener('mouseleave')
  onPressEnd() {
    clearTimeout(this.timeoutId);
  }
}
