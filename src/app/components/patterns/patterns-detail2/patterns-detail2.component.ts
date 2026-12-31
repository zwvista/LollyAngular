import { Component, Inject, OnInit } from '@angular/core';
import { SettingsService } from '../../../shared/view-models/misc/settings.service';
import { PatternsService } from '../../../shared/view-models/wpp/patterns.service';
import { MPattern } from '../../../shared/models/wpp/pattern';
import { container } from 'tsyringe';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
    selector: 'app-patterns-detail2',
    templateUrl: './patterns-detail2.component.html',
    styleUrls: ['./patterns-detail2.component.css'],
    standalone: false
})
export class PatternsDetail2Component implements OnInit {

  patternsService = container.resolve(PatternsService);
  settingsService = container.resolve(SettingsService);
  item: MPattern;

  constructor(private dialogRef: MatDialogRef<PatternsDetail2Component>,
              @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  ngOnInit() {
    const id = this.data.id;
    const itemOld = this.patternsService.patterns.find(value => value.id === id);
    this.item = itemOld ? Object.create(itemOld) as MPattern : this.patternsService.newPattern();
  }

  cancel() {
    this.dialogRef.close();
  }

  async save() {
    this.item.pattern = this.settingsService.autoCorrectInput(this.item.pattern);
    await (this.item.id ? this.patternsService.update(this.item) : this.patternsService.create(this.item));
    this.dialogRef.close();
  }
}
