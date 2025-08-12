import {
  Component,
  ElementRef,
  TemplateRef,
  ViewChild,
  ViewContainerRef
} from '@angular/core';

@Component({
  selector: 'app-fourth-level',
  templateUrl: './fourth-level.component.html',
  styleUrls: ['./fourth-level.component.css']
})
export class FourthLevelComponent {

  numbers = [1, 2, 3, 4, 5];

  @ViewChild('sampleText', { read: TemplateRef }) sampleTemplate!: TemplateRef<any>;
  @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;

  btnClick1() {
    this.container.clear();
    this.container.insert(
      this.sampleTemplate.createEmbeddedView({ myName: 'pavithra' })
    );
  }
}
