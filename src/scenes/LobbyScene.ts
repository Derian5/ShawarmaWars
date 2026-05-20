import { Scene } from './Scene';
import { Button } from '../ui/Button';
import { Game } from '../core/Game';
import { MenuScene } from './MenuScene';
import { MapData } from '../data/maps';

interface VictoryToggle {
  id: string;
  label: string;
  enabled: boolean;
}

export class LobbyScene implements Scene {
  private width = 0;
  private height = 0;
  private game: Game;
  private backButton: Button;
  private gameName: string;
  private map: MapData;
  private victoryPoints: number;
  private neutralCount: number;
  private victoryToggles: VictoryToggle[];
  private players: string[];
  private readyButton: Button;

  constructor(
    game: Game,
    gameName: string,
    map: MapData,
    victoryPoints: number,
    neutralCount: number,
    victoryToggles: VictoryToggle[],
  ) {
    this.game = game;
    this.gameName = gameName;
    this.map = map;
    this.victoryPoints = victoryPoints;
    this.neutralCount = neutralCount;
    this.victoryToggles = victoryToggles.filter((t) => t.enabled);
    this.players = ['Вы (создатель)'];

    this.backButton = new Button({
      x: 0, y: 0,
      width: 180, height: 45,
      text: '← Выйти',
      onClick: () => this.game.setScene(new MenuScene(this.game)),
    });

    this.readyButton = new Button({
      x: 0, y: 0,
      width: 200, height: 50,
      text: 'Готов!',
      bgColor: 'rgba(46, 204, 113, 0.2)',
      hoverColor: 'rgba(46, 204, 113, 0.4)',
      onClick: () => console.log('Игрок готов'),
    });
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;

    this.backButton.x = 20;
    this.backButton.y = height - 65;

    this.readyButton.x = width - 220;
    this.readyButton.y = height - 80;
  }

  handleMouseMove(x: number, y: number) {
    this.backButton.handleMouseMove(x, y);
    this.readyButton.handleMouseMove(x, y);
  }

  handleClick(x: number, y: number) {
    this.backButton.handleClick(x, y);
    this.readyButton.handleClick(x, y);
  }

  handleMouseDown(_x: number, _y: number) {}
  handleMouseUp() {}
  handleKeyDown(_e: KeyboardEvent) {}
  handleWheel(_e: WheelEvent) {}

  render(ctx: CanvasRenderingContext2D) {
    this.drawBackground(ctx);
    this.drawTitle(ctx);
    this.drawPlayerList(ctx);
    this.drawMapInfo(ctx);
    this.drawGameSettings(ctx);
    this.readyButton.render(ctx);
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
    const fontSize = Math.min(32, this.width * 0.055);
    ctx.font = `bold ${fontSize}px 'Georgia', serif`;
    ctx.fillStyle = '#f1c40f';
    ctx.shadowColor = '#f39c12';
    ctx.shadowBlur = 20;
    ctx.fillText(`Лобби: ${this.gameName}`, this.width / 2, 30);
    ctx.shadowBlur = 0;
  }

  private drawPlayerList(ctx: CanvasRenderingContext2D) {
    const leftX = this.width * 0.04;
    const topY = 80;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillStyle = '#f1c40f';
    ctx.fillText('Игроки', leftX, topY);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    const listWidth = Math.min(280, this.width * 0.35);
    const listHeight = this.height - topY - 160;
    ctx.fillRect(leftX, topY + 24, listWidth, listHeight);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.strokeRect(leftX, topY + 24, listWidth, listHeight);

    this.players.forEach((name, i) => {
      const y = topY + 32 + i * 30;
      if (y > topY + 24 + listHeight - 30) return;

      ctx.font = '15px Georgia, serif';
      ctx.fillStyle = i === 0 ? '#f1c40f' : '#ecf0f1';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(`${i === 0 ? '👑 ' : '● '}${name}`, leftX + 12, y);

      if (i === 0) {
        ctx.font = '11px Georgia, serif';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fillText('ожидание игроков...', leftX + 12, y + 18);
      }
    });
  }

  private drawMapInfo(ctx: CanvasRenderingContext2D) {
    const panelLeft = this.width * 0.45;
    const panelWidth = this.width - panelLeft - this.width * 0.04;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillStyle = '#f1c40f';
    ctx.fillText('Карта', panelLeft, 80);

    const imgY = 108;
    const imgSize = Math.min(180, panelWidth);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(panelLeft, imgY, imgSize, imgSize * 0.55);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.strokeRect(panelLeft, imgY, imgSize, imgSize * 0.55);

    ctx.font = '12px Georgia, serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.textAlign = 'center';
    ctx.fillText('🗺️ ' + this.map.name, panelLeft + imgSize / 2, imgY + imgSize * 0.22);
    ctx.textAlign = 'left';

    const textX = panelLeft + imgSize + 16;
    if (textX < panelLeft + panelWidth) {
      ctx.font = '15px Georgia, serif';
      ctx.fillStyle = '#bdc3c7';
      ctx.fillText(`Игроки: ${this.map.players}`, textX, 110);
      ctx.fillText(`Размер: ${this.map.size}`, textX, 134);
    }

    const descY = imgY + imgSize * 0.55 + 10;
    ctx.font = '14px Georgia, serif';
    ctx.fillStyle = '#95a5a6';
    const descWidth = panelWidth;
    this.wrapText(ctx, this.map.description, panelLeft, descY, descWidth, 20, 4);
  }

  private drawGameSettings(ctx: CanvasRenderingContext2D) {
    const panelLeft = this.width * 0.45;
    const baseY = this.height * 0.52;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillStyle = '#f1c40f';
    ctx.fillText('Параметры игры', panelLeft, baseY);

    ctx.font = '15px Georgia, serif';
    ctx.fillStyle = '#bdc3c7';
    ctx.fillText(`Победных очков: ${this.victoryPoints}`, panelLeft, baseY + 28);
    ctx.fillText(`Местечковых шаурмечных: ${this.neutralCount}`, panelLeft, baseY + 52);

    let vy = baseY + 80;
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillStyle = '#f1c40f';
    ctx.fillText('Победы:', panelLeft, vy);
    vy += 22;

    if (this.victoryToggles.length === 0) {
      ctx.font = '13px Georgia, serif';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.fillText('— нет активных условий —', panelLeft, vy);
      vy += 22;
    } else {
      for (const t of this.victoryToggles) {
        ctx.font = '14px Georgia, serif';
        ctx.fillStyle = '#2ecc71';
        ctx.fillText(`✅ ${t.label}`, panelLeft, vy);
        vy += 22;
      }
    }

    ctx.font = '13px Georgia, serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fillText('Ожидание создания игры...', panelLeft, vy + 10);
  }

  private wrapText(
    ctx: CanvasRenderingContext2D,
    text: string, x: number, y: number,
    maxWidth: number, lineH: number, maxLines: number,
  ) {
    const words = text.split(' ');
    let line = '';
    let lineCount = 0;
    for (const word of words) {
      const test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, y + lineCount * lineH);
        lineCount++;
        if (lineCount >= maxLines) {
          ctx.fillText('...', x, y + (lineCount - 1) * lineH + lineH);
          return;
        }
        line = word;
      } else {
        line = test;
      }
    }
    if (line && lineCount < maxLines) {
      ctx.fillText(line, x, y + lineCount * lineH);
    }
  }
}
