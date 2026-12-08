/*
 The MIT License (MIT)

 Copyright (c) 2017-2026 Stefano Cappa (Ks89)

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights
 to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all
 copies or substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NON INFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 SOFTWARE.
 */

import { Directive, ElementRef, inject, OnChanges, OnInit, Renderer2, input } from '@angular/core';
import { Size } from '../model/size.interface';

/**
 * Directive to change the size of an element.
 */
@Directive({ selector: '[ksSize]' })
export class SizeDirective implements OnInit, OnChanges {
  /**
   * Object of type `Size` to resize the element.
   */
  readonly sizeConfig = input<{ [K in keyof Size]: Size[K] | null }>();

  private renderer: Renderer2 = inject(Renderer2);
  private el: ElementRef = inject(ElementRef);

  /**
   * Method `ngOnInit` to apply the style of this directive.
   * This is an Angular lifecycle hook, so it's called automatically by Angular itself.
   * In particular, it's called only one time!!!
   */
  ngOnInit(): void {
    this.applyStyle();
  }

  /**
   * Method `ngOnChanges` to apply the style of this directive.
   * This is an Angular lifecycle hook, so it's called automatically by Angular itself.
   * In particular, it's called when any data-bound property of a directive changes!!!
   */
  ngOnChanges(): void {
    this.applyStyle();
  }

  /**
   * Private method to change both width and height of an element.
   */
  private applyStyle(): void {
    const sizeConfig = this.sizeConfig();
    if (!sizeConfig) {
      return;
    }
    // apply [style.width]
    if (sizeConfig.width) {
      this.renderer.setStyle(this.el.nativeElement, 'width', sizeConfig.width);
    }
    if (sizeConfig.height) {
      this.renderer.setStyle(this.el.nativeElement, 'height', sizeConfig.height);
    }
  }
}
