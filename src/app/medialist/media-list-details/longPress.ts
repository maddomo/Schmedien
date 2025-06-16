import { Directive, EventEmitter, HostListener, Output } from '@angular/core';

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
