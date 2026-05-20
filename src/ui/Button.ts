export interface ButtonConfig {
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  fontSize?: number;
  bgColor?: string;
  hoverColor?: string;
  textColor?: string;
  onClick: () => void;
}

export class Button {
  public x: number;
  public y: number;
  public width: number;
  public height: number;
  public text: string;
  private fontSize: number;
  private bgColor: string;
  private hoverColor: string;
  private textColor: string;
  private onClick: () => void;
  public isHovered = false;

  constructor(config: ButtonConfig) {
    this.x = config.x;
    this.y = config.y;
    this.width = config.width;
    this.height = config.height;
    this.text = config.text;
    this.fontSize = config.fontSize || 22;
    this.bgColor = config.bgColor || 'rgba(255, 255, 255, 0.1)';
    this.hoverColor = config.hoverColor || 'rgba(255, 255, 255, 0.25)';
    this.textColor = config.textColor || '#ecf0f1';
    this.onClick = config.onClick;
  }

  handleMouseMove(x: number, y: number) {
    this.isHovered = this.contains(x, y);
  }

  handleClick(x: number, y: number) {
    if (this.contains(x, y)) {
      this.onClick();
    }
  }

  private contains(x: number, y: number): boolean {
    return (
      x >= this.x &&
      x <= this.x + this.width &&
      y >= this.y &&
      y <= this.y + this.height
    );
  }

  render(ctx: CanvasRenderingContext2D) {
    const bgColor = this.isHovered ? this.hoverColor : this.bgColor;
    const borderColor = this.isHovered ? '#f1c40f' : 'rgba(255, 255, 255, 0.3)';
    const r = 10;

    ctx.fillStyle = borderColor;
    ctx.beginPath();
    this.roundRect(ctx, this.x, this.y, this.width, this.height, r);
    ctx.fill();

    ctx.fillStyle = bgColor;
    ctx.beginPath();
    this.roundRect(ctx, this.x + 2, this.y + 2, this.width - 4, this.height - 4, r - 1);
    ctx.fill();

    ctx.fillStyle = this.isHovered ? '#f1c40f' : this.textColor;
    ctx.font = `bold ${this.fontSize}px Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.text, this.x + this.width / 2, this.y + this.height / 2);
  }

  private roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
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
