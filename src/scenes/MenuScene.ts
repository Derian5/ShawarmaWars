import { Scene } from './Scene';
import { Button } from '../ui/Button';
import { Game } from '../core/Game';
import { AboutScene } from './AboutScene';
import { SettingsScene } from './SettingsScene';
import { CreateGameScene } from './CreateGameScene';

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  alpha: number;
}

export class MenuScene implements Scene {
  private width = 0;
  private height = 0;
  private buttons: Button[] = [];
  private particles: Particle[] = [];
  private game: Game;

  constructor(game: Game) {
    this.game = game;
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    if (this.particles.length === 0) {
      this.initParticles();
    }
    this.layoutButtons();
  }

  private initParticles() {
    const count = Math.min(80, Math.floor((this.width * this.height) / 15000));
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      size: Math.random() * 2.5 + 0.5,
      speed: Math.random() * 0.4 + 0.1,
      alpha: Math.random() * 0.5 + 0.2,
    }));
  }

  private layoutButtons() {
    const buttonWidth = Math.min(340, this.width * 0.55);
    const buttonHeight = 48;
    const gap = 10;
    const totalHeight = 5 * buttonHeight + 4 * gap;
    const minStartY = this.height * 0.2 + 80;
    const startY = Math.max(minStartY, (this.height - totalHeight) / 2);

    const labels = ['Создать игру', 'Присоединиться по ID', 'Начать поиск игры', 'Настройки', 'Об авторе'];
    this.buttons = labels.map((text, i) => {
      return new Button({
        x: (this.width - buttonWidth) / 2,
        y: startY + i * (buttonHeight + gap),
        width: buttonWidth,
        height: buttonHeight,
        text,
        onClick: () => this.handleButtonClick(i),
      });
    });
  }

  private handleButtonClick(index: number) {
    switch (index) {
      case 0:
        this.game.setScene(new CreateGameScene(this.game));
        break;
      case 1:
        console.log('Присоединиться к игре по ID');
        break;
      case 2:
        console.log('Начать поиск игры');
        break;
      case 3:
        this.game.setScene(new SettingsScene(this.game));
        break;
      case 4:
        this.game.setScene(new AboutScene(this.game));
        break;
    }
  }

  handleMouseMove(x: number, y: number) {
    for (const btn of this.buttons) {
      btn.handleMouseMove(x, y);
    }
  }

  handleClick(x: number, y: number) {
    for (const btn of this.buttons) {
      btn.handleClick(x, y);
    }
  }

  handleMouseDown(_x: number, _y: number) {}
  handleMouseUp() {}
  handleKeyDown(_e: KeyboardEvent) {}
  handleWheel(_e: WheelEvent) {}

  render(ctx: CanvasRenderingContext2D) {
    this.drawBackground(ctx);
    this.drawTitle(ctx);
    for (const btn of this.buttons) {
      btn.render(ctx);
    }
  }

  private drawBackground(ctx: CanvasRenderingContext2D) {
    const gradient = ctx.createLinearGradient(0, 0, 0, this.height);
    gradient.addColorStop(0, '#0f0c29');
    gradient.addColorStop(0.5, '#302b63');
    gradient.addColorStop(1, '#24243e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.width, this.height);

    for (const p of this.particles) {
      p.y -= p.speed;
      if (p.y < 0) {
        p.y = this.height;
        p.x = Math.random() * this.width;
      }
      ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawTitle(ctx: CanvasRenderingContext2D) {
    const title = 'SHAWARMA WARS';
    const fontSize = Math.min(72, this.width * 0.1);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.shadowColor = '#f39c12';
    ctx.shadowBlur = 40;
    ctx.fillStyle = '#f1c40f';
    ctx.font = `bold ${fontSize}px Arial, sans-serif`;
    const titleY = Math.min(this.height * 0.2, 120);
    ctx.fillText(title, this.width / 2, titleY);
    ctx.shadowBlur = 0;

    ctx.font = `${fontSize * 0.25}px Arial, sans-serif`;
    ctx.fillStyle = '#95a5a6';
    ctx.fillText('— Битва за лучшую шаурму —', this.width / 2, titleY + fontSize * 0.7);
  }
}
