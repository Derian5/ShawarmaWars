export interface Scene {
  resize(width: number, height: number): void;
  handleMouseMove(x: number, y: number): void;
  handleClick(x: number, y: number): void;
  handleMouseDown(x: number, y: number): void;
  handleMouseUp(): void;
  handleKeyDown(e: KeyboardEvent): void;
  handleWheel(e: WheelEvent): void;
  render(ctx: CanvasRenderingContext2D): void;
}
