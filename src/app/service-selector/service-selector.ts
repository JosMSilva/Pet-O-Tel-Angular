import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-service-selector',
  imports: [CommonModule],
  templateUrl: './service-selector.html',
  styleUrl: './service-selector.css'
})
export class ServiceSelector {
  @Input() services: { id: number, icon: string, label: string }[] = [];
  @Input() selected: number[] = [];
  @Output() selectedChange = new EventEmitter<number[]>();

  handleClick(id: number) {
    const alreadySelected = this.selected.includes(id);
    const newSelected = alreadySelected
      ? this.selected.filter(x => x !== id)
      : [...this.selected, id];

    this.selectedChange.emit(newSelected);
  }
}
