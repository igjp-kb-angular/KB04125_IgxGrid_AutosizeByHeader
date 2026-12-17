import { AfterViewInit, ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from './data';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent],
})
export class Home implements AfterViewInit {
  protected readonly data = DATA;

  private readonly grid = viewChild.required(IgxGridComponent);

  public ngAfterViewInit() {
    // true を渡すと、ヘッダーの内容だけに合わせて列幅を調整する
    this.grid().columnList.forEach((column) => column.autosize(true));
  }
}
