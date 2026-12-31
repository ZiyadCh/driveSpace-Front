import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trajetStatus',
})
export class TrajetStatusPipe implements PipeTransform {
  transform(status: string | null | undefined): string {
    return status ?? '';
  }
}
