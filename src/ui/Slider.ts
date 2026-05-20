export interface SliderConfig {
  x: number;
  y: number;
  width: number;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  formatLabel?: (v: number) => string;
  onChange: (value: number) => void;
}

export class Slider {
  public x: number;
  public y: number;
  public width: number;
  public label: string;
  public min: number;
  public max: number;
  public step: number;
  public value: number;
  private formatLabel: (v: number) => string;
  private onChange: (value: number) => void;
  public isDragging = false;
  public isHovered = false;

  constructor(config: SliderConfig) {
    this.x = config.x;
    this.y = config.y;
    this.width = config.width;
    this.label = config.label;
    this.min = config.min;
    this.max = config.max;
    this.step = config.step;
    this.value = config.value;
    this.formatLabel = config.formatLabel || ((v) => v.toFixed(1));
    this.onChange = config.onChange;
  }

  private get trackY() { return this.y + 55; }
  private get thumbRadius() { return 11; }
  private get trackHeight() { return 5; }

  handleMouseMove(x: number, y: number) {
    if (this.isDragging) {
      const ratio = Math.max(0, Math.min(1, (x - this.x) / this.width));
      const raw = this.min + ratio * (this.max - this.min);
      const stepped = Math.round(raw / this.step) * this.step;
      const clamped = Math.max(this.min, Math.min(this.max, stepped));
      if (clamped !== this.value) {
        this.value = clamped;
        this.onChange(this.value);
      }
      return;
    }

    const thumbX = this.x + ((this.value - this.min) / (this.max - this.min)) * this.width;
    const dx = x - thumbX;
    const dy = y - this.trackY;
    this.isHovered = Math.sqrt(dx * dx + dy * dy) < this.thumbRadius + 10;
  }

  handleMouseDown(x: number, y: number) {
    const thumbX = this.x + ((this.value - this.min) / (this.max - this.min)) * this.width;
    const dx = x - thumbX;
    const dy = y - this.trackY;
    if (Math.sqrt(dx * dx + dy * dy) < this.thumbRadius + 10) {
      this.isDragging = true;
    }
  }

  handleMouseUp() {
    this.isDragging = false;
  }

  render(ctx: CanvasRenderingContext2D) {
    const trackTop = this.trackY - this.trackHeight / 2;
    const thumbX = this.x + ((this.value - this.min) / (this.max - this.min)) * this.width;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    ctx.font = `bold 18px 'Georgia', serif`;
    ctx.fillStyle = '#ecf0f1';
    ctx.fillText(this.label, this.x, this.y);

    const formatted = this.formatLabel(this.value);
    ctx.font = `16px 'Georgia', serif`;
    ctx.fillStyle = '#f1c40f';
    ctx.textAlign = 'right';
    ctx.fillText(formatted, this.x + this.width, this.y);
    ctx.textAlign = 'left';

    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    this.roundedRect(ctx, this.x, trackTop, this.width, this.trackHeight, 3);
    ctx.fill();

    const fillWidth = thumbX - this.x;
    if (fillWidth > 0) {
      ctx.fillStyle = this.isHovered ? '#f1c40f' : '#e67e22';
      this.roundedRect(ctx, this.x, trackTop, fillWidth, this.trackHeight, 3);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(thumbX, this.trackY, this.thumbRadius, 0, Math.PI * 2);
    ctx.fillStyle = this.isHovered || this.isDragging ? '#f1c40f' : '#ecf0f1';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  private roundedRect(
    ctx: CanvasRenderingContext2D,
    x: number, y: number, w: number, h: number, r: number,
  ) {
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
  }
}
