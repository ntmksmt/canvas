import { Common } from './common';
import { Resize } from '../lib/resize';
import { Update } from '../lib/update';

export class RenderPipeline {
  constructor(canvas: HTMLCanvasElement) {
    Common.init(canvas);

    this._init();
  }

  private async _init() {
    Update.instance.addHandler(this._update.bind(this));

    Resize.instance.resize();
    Update.instance.update();
  }

  private _update() {}
}
