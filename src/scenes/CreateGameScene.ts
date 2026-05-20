import { Scene } from './Scene';
import { Button } from '../ui/Button';
import { TextInput } from '../ui/TextInput';
import { Game } from '../core/Game';
import { MenuScene } from './MenuScene';
import { LobbyScene } from './LobbyScene';
import { MAPS } from '../data/maps';

interface VictoryToggle {
  id: string;
  label: string;
  tooltip: string;
  enabled: boolean;
}

export class CreateGameScene implements Scene {
  private width = 0;
  private height = 0;
  private game: Game;
  private backButton: Button;
  private createButton: Button;
  private nameInput: TextInput;
  private passwordInput: TextInput;
  private selectedMapIndex = 0;
  private victoryPoints = 50;
  private neutralCount = 3;
  private mapScroll = 0;
  private mapListHover = -1;
  private tooltipText = '';

  private victoryToggles: VictoryToggle[] = [
    {
      id: 'tech',
      label: 'Технологическая победа',
      tooltip: 'Построй Шаурматрон 3000 и открой портал в мир вечного лаваша. Первый, кто исследует все технологии шаурмоведения, побеждает.',
      enabled: true,
    },
    {
      id: 'monopoly',
      label: 'Монополистическая победа',
      tooltip: 'Скупи все шаурмечные на районе и стань королём фастфуда. Владей 80% рынка, чтобы объявить себя монополистом.',
      enabled: true,
    },
    {
      id: 'culture',
      label: 'Культурная победа',
      tooltip: 'Распространи шаурму по всему миру! Твой рецепт должен стать настолько популярным, что люди забудут про бургеры.',
      enabled: true,
    },
  ];

  constructor(game: Game) {
    this.game = game;

    this.backButton = new Button({
      x: 0, y: 0,
      width: 160, height: 42,
      text: '← Назад',
      onClick: () => this.game.setScene(new MenuScene(this.game)),
    });

    this.createButton = new Button({
      x: 0, y: 0,
      width: 200, height: 48,
      text: 'Создать игру!',
      bgColor: 'rgba(46, 204, 113, 0.2)',
      hoverColor: 'rgba(46, 204, 113, 0.4)',
      onClick: () => this.onCreateGame(),
    });

    this.nameInput = new TextInput({
      x: 0, y: 0, width: 300, height: 38,
      label: 'Название игры',
      placeholder: 'Введите название...',
      maxLength: 24,
    });

    this.passwordInput = new TextInput({
      x: 0, y: 0, width: 300, height: 38,
      label: 'Пароль (необязательно)',
      placeholder: 'Без пароля',
      maxLength: 16,
      password: true,
    });
  }

  private onCreateGame() {
    const name = this.nameInput.value.trim() || 'Игра без названия';
    this.game.setScene(new LobbyScene(
      this.game, name,
      MAPS[this.selectedMapIndex],
      this.victoryPoints,
      this.neutralCount,
      this.victoryToggles,
    ));
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;

    const inputW = Math.min(300, width * 0.35);

    this.nameInput.x = this.col1X;
    this.nameInput.y = 70;
    this.nameInput.width = inputW;

    this.passwordInput.x = this.col1X;
    this.passwordInput.y = 148;
    this.passwordInput.width = inputW;

    const mapItemH = this.mapItemH;
    const maxScroll = Math.max(0, MAPS.length * mapItemH - this.mapListVisibleH);
    this.mapScroll = Math.min(this.mapScroll, maxScroll);

    this.createButton.x = width - 220;
    this.createButton.y = height - 70;

    this.backButton.x = 20;
    this.backButton.y = height - 60;
  }

  private get mapItemH() { return 32; }
  private get mapListTop() { return 212; }
  private get mapListBottom() { return this.height - 115; }
  private get mapListVisibleH() { return this.mapListBottom - this.mapListTop; }
  private get col1X() { return this.width * 0.04; }
  private get inputW() { return Math.min(300, this.width * 0.35); }
  private get col2X() { return this.width * 0.45; }
  private get col2W() { return this.width - this.col2X - this.width * 0.04; }

  handleMouseMove(x: number, y: number) {
    this.backButton.handleMouseMove(x, y);
    this.createButton.handleMouseMove(x, y);

    const mapItemH = this.mapItemH;
    const col1X = this.col1X;
    const inputW = this.inputW;

    this.mapListHover = -1;
    for (let i = 0; i < MAPS.length; i++) {
      const itemY = this.mapListTop + i * mapItemH - this.mapScroll;
      if (
        x >= col1X && x <= col1X + inputW &&
        y >= itemY && y <= itemY + mapItemH
      ) {
        this.mapListHover = i;
        break;
      }
    }

    this.tooltipText = '';
    const col2X = this.col2X;
    const col2W = this.col2W;

    const toggleY = this.getTogglesY();
    for (let i = 0; i < this.victoryToggles.length; i++) {
      const ty = toggleY + i * 34;
      if (
        x >= col2X && x <= col2X + col2W &&
        y >= ty && y <= ty + 28
      ) {
        this.tooltipText = this.victoryToggles[i].tooltip;
        break;
      }
    }
  }

  private hitTest(
    x: number, y: number,
    bx: number, by: number, bw: number, bh: number,
  ): boolean {
    return x >= bx && x <= bx + bw && y >= by && y <= by + bh;
  }

  private getTogglesY() {
    const imgY = 105;
    const imgSize = Math.min(180, this.col2W);
    const descEnd = imgY + imgSize * 0.55 + 8 + 4 * 20 + 12;
    return Math.max(descEnd, this.height * 0.36);
  }

  private get switchX() { return this.col2X + this.col2W * 0.55; }

  private getOptionsY() {
    const toggleY = this.getTogglesY();
    return toggleY + this.victoryToggles.length * 34 + 20;
  }

  handleClick(x: number, y: number) {
    this.backButton.handleClick(x, y);
    this.createButton.handleClick(x, y);

    const focused = this.nameInput.handleClick(x, y) || this.passwordInput.handleClick(x, y);
    if (!focused) {
      this.nameInput.blur();
      this.passwordInput.blur();
    }

    const col1X = this.col1X;
    const inputW = this.inputW;
    const mapItemH = this.mapItemH;

    for (let i = 0; i < MAPS.length; i++) {
      const itemY = this.mapListTop + i * mapItemH - this.mapScroll;
      if (this.hitTest(x, y, col1X, itemY, inputW, mapItemH)) {
        this.selectedMapIndex = i;
        return;
      }
    }

    const col2X = this.col2X;
    const col2W = this.col2W;
    const btnSize = 26;
    const sx = this.switchX;

    const toggleY = this.getTogglesY();
    for (let i = 0; i < this.victoryToggles.length; i++) {
      const ty = toggleY + i * 34;
      if (this.hitTest(x, y, sx, ty, 52, 28)) {
        this.victoryToggles[i].enabled = !this.victoryToggles[i].enabled;
        return;
      }
    }

    const optY = this.getOptionsY();

    const vpDecX = sx;
    const vpIncX = sx + 32;
    if (this.hitTest(x, y, vpDecX, optY + 2, btnSize, btnSize)) {
      this.victoryPoints = Math.max(10, this.victoryPoints - 10);
      return;
    }
    if (this.hitTest(x, y, vpIncX, optY + 2, btnSize, btnSize)) {
      this.victoryPoints = Math.min(200, this.victoryPoints + 10);
      return;
    }

    const neuY = optY + 54;
    if (this.hitTest(x, y, vpDecX, neuY + 2, btnSize, btnSize)) {
      this.neutralCount = Math.max(0, this.neutralCount - 1);
      return;
    }
    if (this.hitTest(x, y, vpIncX, neuY + 2, btnSize, btnSize)) {
      this.neutralCount = Math.min(10, this.neutralCount + 1);
      return;
    }
  }

  handleMouseDown(_x: number, _y: number) {}
  handleMouseUp() {}

  handleKeyDown(e: KeyboardEvent) {
    this.nameInput.handleKeyDown(e);
    this.passwordInput.handleKeyDown(e);
  }

  handleWheel(e: WheelEvent) {
    const maxScroll = Math.max(0, MAPS.length * this.mapItemH - this.mapListVisibleH);
    this.mapScroll += e.deltaY * 0.5;
    this.mapScroll = Math.max(0, Math.min(this.mapScroll, maxScroll));
  }

  render(ctx: CanvasRenderingContext2D) {
    this.drawBackground(ctx);
    this.drawTitle(ctx);
    this.nameInput.render(ctx);
    this.passwordInput.render(ctx);
    this.drawMapList(ctx);
    this.drawMapDetails(ctx);
    this.drawToggles(ctx);
    this.drawOptions(ctx);
    this.createButton.render(ctx);
    this.backButton.render(ctx);
    this.drawTooltip(ctx);
  }

  private drawTooltip(ctx: CanvasRenderingContext2D) {
    if (!this.tooltipText) return;

    const maxW = 320;
    const pad = 12;
    const lineH = 17;

    ctx.font = '13px Georgia, serif';
    const words = this.tooltipText.split(' ');
    const lines: string[] = [];
    let line = '';
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW - pad * 2 && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);

    const boxW = maxW;
    const boxH = lines.length * lineH + pad * 2;
    const boxX = Math.min(this.col2X, this.width - boxW - 10);
    const boxY = Math.max(10, this.getTogglesY() - boxH - 10);

    ctx.fillStyle = 'rgba(15, 12, 41, 0.95)';
    ctx.strokeStyle = 'rgba(241, 196, 15, 0.5)';
    ctx.lineWidth = 1;
    this.roundedRect(ctx, boxX, boxY, boxW, boxH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f1c40f';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], boxX + pad, boxY + pad + i * lineH);
    }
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
    ctx.fillText('Создание игры', this.width / 2, 26);
  }

  private drawMapList(ctx: CanvasRenderingContext2D) {
    const col1X = this.col1X;
    const inputW = this.inputW;
    const mapItemH = this.mapItemH;
    const visibleH = this.mapListVisibleH;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillStyle = '#bdc3c7';
    ctx.fillText('Выберите карту:', col1X, this.mapListTop - 16);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(col1X, this.mapListTop, inputW, visibleH);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.strokeRect(col1X, this.mapListTop, inputW, visibleH);

    ctx.save();
    ctx.beginPath();
    ctx.rect(col1X, this.mapListTop, inputW, visibleH);
    ctx.clip();

    for (let i = 0; i < MAPS.length; i++) {
      const y = this.mapListTop + i * mapItemH - this.mapScroll;
      if (y < this.mapListTop - mapItemH || y > this.mapListBottom) continue;

      const selected = i === this.selectedMapIndex;
      const hovered = i === this.mapListHover;

      if (selected) {
        ctx.fillStyle = 'rgba(241, 196, 15, 0.25)';
      } else if (hovered) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      } else {
        ctx.fillStyle = 'transparent';
      }
      ctx.fillRect(col1X, y, inputW, mapItemH);

      if (selected) {
        ctx.fillStyle = '#f1c40f';
        ctx.font = 'bold 14px Georgia, serif';
      } else {
        ctx.fillStyle = hovered ? '#ecf0f1' : '#95a5a6';
        ctx.font = '14px Georgia, serif';
      }

      ctx.fillText(MAPS[i].name, col1X + 8, y + mapItemH / 2);
    }

    ctx.restore();

    const totalH = MAPS.length * mapItemH;
    if (totalH > visibleH) {
      const trackX = col1X + inputW - 8;
      const trackH = visibleH;
      const thumbH = Math.max(20, trackH * (visibleH / totalH));
      const thumbY = this.mapListTop + (this.mapScroll / (totalH - visibleH)) * (trackH - thumbH);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      this.roundedRect(ctx, trackX, this.mapListTop, 5, trackH, 3);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      this.roundedRect(ctx, trackX, thumbY, 5, thumbH, 3);
      ctx.fill();
    }
  }

  private drawMapDetails(ctx: CanvasRenderingContext2D) {
    const col2X = this.col2X;
    const col2W = this.col2W;
    if (col2W <= 0) return;

    const map = MAPS[this.selectedMapIndex];

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillStyle = '#f1c40f';
    ctx.fillText(map.name, col2X, 72);

    const imgX = col2X;
    const imgY = 105;
    const imgSize = Math.min(180, col2W);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(imgX, imgY, imgSize, imgSize * 0.55);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.strokeRect(imgX, imgY, imgSize, imgSize * 0.55);

    ctx.font = '12px Georgia, serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.textAlign = 'center';
    ctx.fillText('🗺️ Изображение карты', imgX + imgSize / 2, imgY + imgSize * 0.27);
    ctx.textAlign = 'left';

    const detailY = imgY + imgSize * 0.55 + 8;
    ctx.font = '14px Georgia, serif';
    ctx.fillStyle = '#bdc3c7';
    ctx.fillText(`Игроки: ${map.players}  |  Размер: ${map.size}`, col2X, detailY);

    ctx.font = '13px Georgia, serif';
    ctx.fillStyle = '#95a5a6';
    this.wrapText(ctx, map.description, col2X, detailY + 22, col2W, 20, 4);
  }

  private drawToggles(ctx: CanvasRenderingContext2D) {
    const col2X = this.col2X;
    const toggleY = this.getTogglesY();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillStyle = '#f1c40f';
    ctx.fillText('Условия победы', col2X, toggleY - 10);

    for (let i = 0; i < this.victoryToggles.length; i++) {
      const t = this.victoryToggles[i];
      const y = toggleY + i * 34;

      const bx = this.switchX;
      const by = y;
      const bw = 52;
      const bh = 28;

      ctx.fillStyle = t.enabled ? 'rgba(46, 204, 113, 0.3)' : 'rgba(255, 255, 255, 0.1)';
      this.roundedRect(ctx, bx, by, bw, bh, 14);
      ctx.fill();

      ctx.strokeStyle = t.enabled ? '#2ecc71' : 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 1;
      this.roundedRect(ctx, bx, by, bw, bh, 14);
      ctx.stroke();

      const thumbX = t.enabled ? bx + bw - 14 : bx + 14;
      ctx.beginPath();
      ctx.arc(thumbX, by + 14, 10, 0, Math.PI * 2);
      ctx.fillStyle = t.enabled ? '#2ecc71' : '#bdc3c7';
      ctx.fill();

      ctx.font = '14px Georgia, serif';
      ctx.fillStyle = this.tooltipText === t.tooltip ? '#fff5cc' : '#ecf0f1';
      ctx.textAlign = 'left';
      ctx.fillText(t.label, col2X, y + 14);
    }
  }

  private drawOptions(ctx: CanvasRenderingContext2D) {
    const col2X = this.col2X;
    const col2W = this.col2W;
    const btnSize = 26;
    const optY = this.getOptionsY();
    const sx = this.switchX;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    const vpDecX = sx;
    const vpIncX = sx + 32;

    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillStyle = '#f1c40f';
    ctx.fillText('Победные очки', col2X, optY + 16);

    ctx.font = '15px Georgia, serif';
    ctx.fillStyle = '#ecf0f1';
    ctx.fillText(`${this.victoryPoints}`, vpIncX + 18, optY + 16);

    this.drawBtn(ctx, vpDecX, optY + 4, btnSize, '-');
    this.drawBtn(ctx, vpIncX, optY + 4, btnSize, '+');

    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.font = '12px Georgia, serif';
    ctx.fillText('10 — 200', vpIncX + 42, optY + 16);

    const neuY = optY + 60;
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillStyle = '#f1c40f';
    ctx.fillText('Местечковые шаурмечные', col2X, neuY + 16);

    ctx.font = '15px Georgia, serif';
    ctx.fillStyle = '#ecf0f1';
    ctx.fillText(`${this.neutralCount}`, vpIncX + 18, neuY + 16);

    this.drawBtn(ctx, vpDecX, neuY + 4, btnSize, '-');
    this.drawBtn(ctx, vpIncX, neuY + 4, btnSize, '+');

    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.font = '12px Georgia, serif';
    ctx.fillText('0 — 10', vpIncX + 42, neuY + 16);
  }

  private drawBtn(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, label: string) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fillRect(x, y, s, s);
    ctx.fillStyle = '#ecf0f1';
    ctx.font = 'bold 17px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + s / 2, y + s / 2 + 1);
    ctx.textAlign = 'left';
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
