export interface TextInputConfig {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  placeholder?: string;
  maxLength?: number;
  password?: boolean;
  value?: string;
  onChange?: (value: string) => void;
}

export class TextInput {
  public x: number;
  public y: number;
  public width: number;
  public height: number;
  public label: string;
  public placeholder: string;
  public maxLength: number;
  public password: boolean;
  public value: string;
  public isFocused = false;
  private onChange?: (value: string) => void;

  constructor(config: TextInputConfig) {
    this.x = config.x;
    this.y = config.y;
    this.width = config.width;
    this.height = config.height;
    this.label = config.label;
    this.placeholder = config.placeholder || '';
    this.maxLength = config.maxLength || 32;
    this.password = config.password || false;
    this.value = config.value || '';
    this.onChange = config.onChange;
  }

  handleClick(x: number, y: number): boolean {
    const hit =
      x >= this.x && x <= this.x + this.width &&
      y >= this.y && y <= this.y + this.height;
    this.isFocused = hit;
    return hit;
  }

  blur() {
    this.isFocused = false;
  }

  handleKeyDown(e: KeyboardEvent) {
    if (!this.isFocused) return;

    if (e.key === 'Backspace') {
      this.value = this.value.slice(0, -1);
      this.onChange?.(this.value);
      return;
    }

    if (e.key.length === 1 && this.value.length < this.maxLength) {
      const allowed = /^[а-яА-Яa-zA-Z0-9 _-]$/;
      if (allowed.test(e.key)) {
        this.value += e.key;
        this.onChange?.(this.value);
      }
    }
  }

  render(ctx: CanvasRenderingContext2D) {
    const r = 8;

    ctx.font = `16px 'Georgia', serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#bdc3c7';
    ctx.fillText(this.label, this.x, this.y - 16);

    ctx.fillStyle = this.isFocused ? 'rgba(241, 196, 15, 0.25)' : 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    this.roundRect(ctx, this.x, this.y, this.width, this.height, r);
    ctx.fill();

    ctx.strokeStyle = this.isFocused ? '#f1c40f' : 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = this.isFocused ? 2 : 1;
    ctx.beginPath();
    this.roundRect(ctx, this.x, this.y, this.width, this.height, r);
    ctx.stroke();

    const displayText = this.password ? '•'.repeat(this.value.length) : this.value;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    if (displayText) {
      ctx.font = `18px 'Courier New', monospace`;
      ctx.fillStyle = '#ecf0f1';
      ctx.fillText(displayText, this.x + 14, this.y + this.height / 2);
    } else {
      ctx.font = `16px 'Georgia', serif`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.fillText(this.placeholder, this.x + 14, this.y + this.height / 2);
    }

    if (this.isFocused) {
      const text = displayText || '';
      const textWidth = ctx.measureText(text).width;
      const cursorX = this.x + 14 + textWidth + 2;
      ctx.fillStyle = '#f1c40f';
      ctx.fillRect(cursorX, this.y + 6, 2, this.height - 12);
    }
  }

  private roundRect(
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
