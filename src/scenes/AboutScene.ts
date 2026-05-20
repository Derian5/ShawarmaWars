import { Scene } from './Scene';
import { Button } from '../ui/Button';
import { Game } from '../core/Game';
import { MenuScene } from './MenuScene';

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  alpha: number;
  hue: number;
}

const SCRIPTURE_LINES = [
  'ОТКРОВЕНИЕ АВТОРА',
  '',
  'В начале была Шаурма. И Шаурма была у Бога,',
  'и Шаурма была Бог. И сказал Автор:',
  '«Да будет Лаваш!» И стал Лаваш.',
  'И увидел Автор, что это хорошо.',
  '',
  'Благословенны будьте, ибо Шаурма —',
  'не просто еда. Шаурма — это путь,',
  'истина и жизнь. Нет другого блюда',
  'под небом, которое бы так насыщало душу',
  'и утробу человеческую.',
  '',
  'Ибо всякий, кто вкусит Шаурму,',
  'обретёт покой в сердце своём',
  'и сытость в животе своём.',
  'А кто не вкусит — да будет',
  'он бродить голодным во тьме',
  'внешней, где плач и скрежет зубов.',
  '',
  'Автор узрел свет во время оно,',
  'когда впервые вкусил идеальную',
  'шаурму у метро «Университет».',
  'И был тот вкус подобен грому небесному,',
  'и разверзлись хляби небесные,',
  'и полился соус чесночный.',
  'И пал Автор на колени свои',
  'и воззвал: «Господи, почему же',
  'я раньше не знал сего блюда?»',
  '',
  'И был ему глас с небес:',
  '«Иди и проповедуй. Научи все народы,',
  'как заворачивать шаурму правильно,',
  'дабы не развалилась она на пути своём».',
  '',
  'С тех пор проповедует Автор учение',
  'о Святой Шаурме. Нет греха больше,',
  'чем класть в шаурму майонез.',
  'Ибо майонез — это порождение тьмы,',
  'исчадие ада, мерзость запустения.',
  'Только чесночный соус свят!',
  'Только ткемали благословен!',
  '',
  'Нет добродетели выше, чем',
  'поделиться шаурмой с ближним своим.',
  'Ибо сказано: если друг твой голоден,',
  'разломи шаурму пополам и отдай',
  'половину ему. И возрадуются оба.',
  'А если враг твой голоден —',
  'дай ему шаурму с перцем хабанеро,',
  'и возрадуешься ты один.',
  '',
  'Заповеди Шаурмы:',
  '1. Да не смешаешь ты курицу со свининой,',
  '   ибо это мерзость перед лавашом.',
  '2. Да не пожалеешь ты соуса,',
  '   ибо сухая шаурма — скорбь великая.',
  '3. Да не дашь остыть шаурме своей,',
  '   ибо холодная шаурма мертва есть.',
  '4. Да не назовешь ты шаурму кебабом,',
  '   ибо это хула великая на Духа Святого.',
  '5. Да не ешь ты шаурму без лука,',
  '   ибо лук — слёзы радости и острота бытия.',
  '6. Да не жалеешь ты огурца маринованного,',
  '   ибо хруст его — музыка для ушей Господа.',
  '7. Возлюби шаурму твою всем сердцем твоим,',
  '   и всею крепостью твоею, и всем разумением твоим.',
  '8. Да не пройдёшь ты мимо ларька с шаурмой',
  '   в час глада твоего, ибо криво завёрнутая',
  '   шаурма лучше, чем ничего.',
  '',
  'Молитва Шаурмическая:',
  '«Отче наш, Иже еси на небеси,',
  'да святится имя Твоё Шаурма,',
  'да приидет Царствие Твоё,',
  'да будет воля Твоя, яко на небеси',
  'и на земле. Лаваш наш насущный',
  'даждь нам днесь... и добавки просим».',
  '',
  'Чудеса Шаурмические:',
  '',
  'И явил Автор знамение великое:',
  'взял он пять шаурм и пять',
  'бутылок колы и накормил',
  'пять тысяч человек. И ещё осталось.',
  'И спросили его ученики: «Как это у тебя',
  'получилось?» И ответил Автор:',
  '«Я просто заказал оптом».',
  '',
  'Другое чудо: шёл Автор по рынку,',
  'и подошёл к нему прокажённый,',
  'и сказал: «Дай мне шаурму».',
  'И дал ему Автор шаурму.',
  'И прокажённый съел её, и кожа его',
  'стала чиста. И воскликнул он:',
  '«Это всё чесночный соус!»',
  '',
  'Притча о блудной шаурме:',
  '',
  'У одного человека было две шаурмы.',
  'И сказал младший брат: «Отдай мне',
  'мою долю шаурмы». И отец разделил',
  'шаурмы между ними. И пошёл младший',
  'в страну далёкую и проел всё там',
  'с друзьями своими. И настал голод',
  'в стране той, и начал он есть',
  'фастфуд. Но покаялся он и вернулся',
  'к отцу. И заколол отец упитанную',
  'шаурму в честь возвращения его.',
  'Ибо сказал: «Эта шаурма моя была',
  'потеряна и нашлась».',
  '',
  'Приходите, братья и сестры!',
  'Примите шаурму в сердце своё!',
  'Автор ждёт вас на углу',
  'Большого и Малого Шаурмовых переулков.',
  'Храм Шаурмы открыт ежедневно',
  'с 10:00 до 23:00 без перерыва.',
  'Каждое воскресенье —',
  'бесплатная дегустация.',
  'После — коллективное пение',
  '«Шаурма нам светит»',
  'и хоровод вокруг лаваша.',
  '',
  'Аллилуйя! Аллилуйя! Аллилуйя!',
  'Шаурма грядёт!',
  'Слава в вышних Шаурме,',
  'и на земле мир,',
  'и среди людей — довольство!',
  '',
  'Благословение Автора:',
  'Да будет лаваш твой мягок,',
  'да будет мясо твоё сочно,',
  'да не кончится соус твой вовек,',
  'и да не упадёт начинка',
  'на одежду твою. Аминь.',
];

export class AboutScene implements Scene {
  private width = 0;
  private height = 0;
  private particles: Particle[] = [];
  private scrollY = 0;
  private backButton: Button;
  private game: Game;
  private lastTime = 0;
  private starField: { x: number; y: number; speed: number; size: number }[] = [];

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
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.backButton.x = 20;
    this.backButton.y = height - 65;
    if (this.particles.length === 0) {
      this.initParticles();
    }
    if (this.starField.length === 0) {
      this.initStars();
    }
  }

  private initParticles() {
    const count = Math.min(80, Math.floor((this.width * this.height) / 15000));
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      size: Math.random() * 2.5 + 0.5,
      speed: Math.random() * 0.3 + 0.05,
      alpha: Math.random() * 0.6 + 0.2,
      hue: Math.random() * 60 + 30,
    }));
  }

  private initStars() {
    const count = Math.min(150, Math.floor((this.width * this.height) / 8000));
    this.starField = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      speed: Math.random() * 2 + 0.5,
      size: Math.random() * 2 + 0.3,
    }));
  }

  handleMouseMove(x: number, y: number) {
    this.backButton.handleMouseMove(x, y);
  }

  handleClick(x: number, y: number) {
    this.backButton.handleClick(x, y);
  }

  handleMouseDown(_x: number, _y: number) {}
  handleMouseUp() {}
  handleKeyDown(_e: KeyboardEvent) {}
  handleWheel(_e: WheelEvent) {}

  render(ctx: CanvasRenderingContext2D) {
    this.drawHyperspace(ctx);
    this.drawCrawl(ctx);
    this.backButton.render(ctx);
  }

  private drawHyperspace(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#000004';
    ctx.fillRect(0, 0, this.width, this.height);

    for (const s of this.starField) {
      s.y += s.speed;
      if (s.y > this.height) {
        s.y = 0;
        s.x = Math.random() * this.width;
      }
      const brightness = Math.min(1, (this.height - s.y) / this.height * 1.5);
      ctx.fillStyle = `rgba(255, 255, 255, ${brightness * 0.6})`;
      ctx.beginPath();
      const stretch = 1 + s.speed * 2;
      ctx.ellipse(s.x, s.y, s.size, s.size * stretch, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawCrawl(ctx: CanvasRenderingContext2D) {
    this.scrollY += 0.35;
    if (this.scrollY < 0) this.scrollY = 0;

    const centerX = this.width / 2;
    const bottom = this.height * 0.92;
    const range = this.height * 0.85;
    const SPACING = 30;
    const C = 180;
    const MAX_W = 1400;
    const logNorm = Math.log(MAX_W / C + 1);
    const prescroll = SPACING * 4;

    SCRIPTURE_LINES.forEach((line, i) => {
      const worldY = this.scrollY + prescroll - i * SPACING;
      if (worldY < -10 || worldY > MAX_W) return;

      const persp = C / (worldY + C);
      const screenY = bottom - range * Math.log(worldY / C + 1) / logNorm;
      const scale = 0.2 + persp * 0.85;

      const fadeIn = Math.min(1, (worldY + 10) / 40);
      const fadeOut = Math.min(1, (MAX_W - worldY) / 120);
      const alpha = Math.min(fadeIn, fadeOut);

      ctx.save();
      ctx.translate(centerX, screenY);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;

      const baseSize = 24;
      if (i === 0) {
        ctx.font = `bold ${baseSize * 1.5}px 'Georgia', serif`;
        ctx.fillStyle = '#f1c40f';
      } else if (line.startsWith('Заповеди Шаурмы:') || line.startsWith('Молитва') || line.startsWith('Чудеса') || line.startsWith('Притча') || line.startsWith('Благословение')) {
        ctx.font = `bold ${baseSize}px 'Georgia', serif`;
        ctx.fillStyle = '#f39c12';
      } else if (/^\d+\./.test(line)) {
        ctx.font = `${baseSize - 2}px 'Georgia', serif`;
        ctx.fillStyle = '#e67e22';
      } else if (line === '' || line.startsWith('   ')) {
        ctx.font = `${baseSize - 2}px 'Georgia', serif`;
        ctx.fillStyle = '#d35400';
      } else if (i > SCRIPTURE_LINES.length - 7) {
        ctx.font = `bold ${baseSize}px 'Georgia', serif`;
        ctx.fillStyle = '#f1c40f';
      } else {
        ctx.font = `${baseSize - 2}px 'Georgia', serif`;
        ctx.fillStyle = '#e67e22';
      }

      ctx.fillText(line, 0, 0);
      ctx.restore();
    });

    ctx.globalAlpha = 1;

    if (this.scrollY > SCRIPTURE_LINES.length * SPACING + prescroll) {
      this.scrollY = 0;
    }
  }
}
