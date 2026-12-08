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

import { Directive, ElementRef, HostListener, inject, Renderer2, output, input } from '@angular/core';
import { SafeResourceUrl } from '@angular/platform-browser';

/**
 * Directive to add fallback image if the original one is not reachable.
 */
@Directive({ selector: '[ksFallbackImage]' })
export class FallbackImageDirective {
  readonly fallbackImg = input<string | SafeResourceUrl | null>();

  readonly fallbackApplied = output<boolean>();

  private renderer: Renderer2 = inject(Renderer2);
  private el: ElementRef = inject(ElementRef);

  @HostListener('error') onError(): void {
    const fallbackImg = this.fallbackImg();
    if (!fallbackImg) {
      this.fallbackApplied.emit(false);
      return;
    }
    const fallbackUrl = fallbackImg.toString();
    if (!/^https?:\/\//i.test(fallbackUrl) && !fallbackUrl.startsWith('/') && !fallbackUrl.startsWith('./')) {
      this.fallbackApplied.emit(false);
      return;
    }
    this.renderer.setAttribute(this.el.nativeElement, 'src', fallbackUrl);
    this.fallbackApplied.emit(true);
  }
}
