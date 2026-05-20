import { Scene } from './Scene';
import { Button } from '../ui/Button';
import { Slider } from '../ui/Slider';
import { Game } from '../core/Game';
import { MenuScene } from './MenuScene';
import { settingsStore } from '../settings/SettingsStore';

export class SettingsScene implements Scene {
  private width = 0;
  private height = 0;
  private backButton: Button;
  private sliders: Slider[] = [];
  private game: Game;

  constructor(game: Game) {
    this.game = game;

    this.backButton = new Button({
      x: 0,
      y: 0,
      width: 180,
      height: 45,
      text: '← Назад',
      onClick: () => this.game.setScene(new MenuScene(this.game)),
    });

    this.initSliders();
  }

  private initSliders() {
    this.sliders = [
      new Slider({
        x: 0, y: 0,
        width: 400,
        label: 'Громкость музыки',
        min: 0, max: 1, step: 0.05,
        value: settingsStore.get('musicVolume'),
        formatLabel: (v) => `${Math.round(v * 100)}%`,
        onChange: (v) => settingsStore.set('musicVolume', v),
      }),
      new Slider({
        x: 0, y: 0,
        width: 400,
        label: 'Громкость звуков',
        min: 0, max: 1, step: 0.05,
        value: settingsStore.get('sfxVolume'),
        formatLabel: (v) => `${Math.round(v * 100)}%`,
        onChange: (v) => settingsStore.set('sfxVolume', v),
      }),
      new Slider({
        x: 0, y: 0,
        width: 400,
        label: 'Задержка подсказок',
        min: 0.2, max: 3, step: 0.1,
        value: settingsStore.get('tooltipDelay'),
        formatLabel: (v) => `${v.toFixed(1)} с`,
        onChange: (v) => settingsStore.set('tooltipDelay', v),
      }),
    ];
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.backButton.x = 20;
    this.backButton.y = height - 65;

    const sliderWidth = Math.min(400, width * 0.6);
    const startX = (width - sliderWidth) / 2;
    const startY = height * 0.18;
    const gap = 110;

    this.sliders.forEach((sl, i) => {
      sl.x = startX;
      sl.y = startY + i * gap;
      sl.width = sliderWidth;
    });
  }

  handleMouseMove(x: number, y: number) {
    this.backButton.handleMouseMove(x, y);
    for (const sl of this.sliders) {
      sl.handleMouseMove(x, y);
    }
  }

  handleClick(x: number, y: number) {
    this.backButton.handleClick(x, y);
  }

  handleMouseDown(x: number, y: number) {
    for (const sl of this.sliders) {
      sl.handleMouseDown(x, y);
    }
  }

  handleMouseUp() {
    for (const sl of this.sliders) {
      sl.handleMouseUp();
    }
  }

  handleKeyDown(_e: KeyboardEvent) {}
  handleWheel(_e: WheelEvent) {}

  render(ctx: CanvasRenderingContext2D) {
    this.drawBackground(ctx);
    this.drawTitle(ctx);
    for (const sl of this.sliders) {
      sl.render(ctx);
    }
    this.backButton.render(ctx);
  }

  private drawBackground(ctx: CanvasRenderingContext2D) {
    const gradient = ctx.createLinearGradient(0, 0, 0, this.height);
    gradient.addColorStop(0, '#0f0c29');
    gradient.addColorStop(0.5, '#302b63');
    gradient.addColorStop(1, '#24243e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  private drawTitle(ctx: CanvasRenderingContext2D) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSize = Math.min(42, this.width * 0.07);
    ctx.font = `bold ${fontSize}px 'Georgia', serif`;
    ctx.fillStyle = '#f1c40f';
    ctx.shadowColor = '#f39c12';
    ctx.shadowBlur = 30;
    ctx.fillText('Настройки', this.width / 2, this.height * 0.08);
    ctx.shadowBlur = 0;
  }
}
