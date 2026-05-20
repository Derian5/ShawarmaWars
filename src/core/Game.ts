import { Scene } from '../scenes/Scene';
import { MenuScene } from '../scenes/MenuScene';

export type SceneConstructor = (game: Game) => Scene;

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private scene: Scene;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.scene = new MenuScene(this);

    this.handleResize();
    window.addEventListener('resize', this.handleResize);

    this.canvas.addEventListener('mousemove', this.handleMouseMove);
    this.canvas.addEventListener('click', this.handleClick);
    this.canvas.addEventListener('mousedown', this.handleMouseDown);
    this.canvas.addEventListener('mouseup', this.handleMouseUp);
    this.canvas.addEventListener('mouseleave', this.handleMouseUp);
    window.addEventListener('keydown', this.handleKeyDown);
    this.canvas.addEventListener('wheel', this.handleWheel);

    this.loop();
  }

  setScene(scene: Scene) {
    this.scene = scene;
    this.scene.resize(this.canvas.width, this.canvas.height);
  }

  private handleResize = () => {
    this.canvas.width = this.canvas.clientWidth;
    this.canvas.height = this.canvas.clientHeight;
    this.scene.resize(this.canvas.width, this.canvas.height);
  };

  private handleMouseMove = (e: MouseEvent) => {
    this.scene.handleMouseMove(e.offsetX, e.offsetY);
  };

  private handleClick = (e: MouseEvent) => {
    this.scene.handleClick(e.offsetX, e.offsetY);
  };

  private handleMouseDown = (e: MouseEvent) => {
    this.scene.handleMouseDown(e.offsetX, e.offsetY);
  };

  private handleMouseUp = () => {
    this.scene.handleMouseUp();
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    this.scene.handleKeyDown(e);
  };

  private handleWheel = (e: WheelEvent) => {
    this.scene.handleWheel(e);
  };

  private loop = () => {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.scene.render(this.ctx);
    requestAnimationFrame(this.loop);
  };
}
