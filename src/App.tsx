import {
  Activity,
  ArrowLeft,
  BadgeCheck,
  Banknote,
  Check,
  ChevronRight,
  Clock3,
  FileCheck,
  Gift,
  HeartHandshake,
  Link,
  MessageCircle,
  PackageCheck,
  PawPrint,
  Plus,
  Route,
  ShieldCheck,
  Star,
  UserRoundCheck,
  Users,
  Video,
  Wallet,
  X
} from 'lucide-react';
import { useMemo, useState } from 'react';

type Screen = 'feed' | 'create' | 'status' | 'profile';
type HelpMode = 'money' | 'route' | 'item' | 'contact';

type RequestCard = {
  id: string;
  name: string;
  title: string;
  location: string;
  category: string;
  target: string;
  amount?: number;
  funded?: number;
  deadline: string;
  trust: number;
  helpCredit: number;
  risk: 'низкий' | 'средний';
  story: string;
  media: string[];
  socials: string[];
  links: string[];
  needs: Array<{ mode: HelpMode; label: string; value: string }>;
  checks: string[];
  color: string;
};

const helpModes: Record<HelpMode, { label: string; icon: typeof Banknote }> = {
  money: { label: 'Деньги', icon: Banknote },
  route: { label: 'Логистика', icon: Route },
  item: { label: 'Вещь', icon: Gift },
  contact: { label: 'Контакт', icon: Users }
};

const requests: RequestCard[] = [
  {
    id: 'cat-relocation',
    name: 'Алина, 29',
    title: 'Перевезти кота и документы в Тбилиси',
    location: 'Москва',
    category: 'Переезд / животные',
    target: 'нужны билеты, переноска и человек с опытом перелета с котом',
    amount: 48000,
    funded: 31000,
    deadline: '18 часов',
    trust: 94,
    helpCredit: 38,
    risk: 'низкий',
    story:
      'Рабочая виза одобрена, но дата вылета сдвинулась. Деньги помогают закрыть билеты, но еще важнее найти переноску IATA и человека, который уже проходил ветконтроль.',
    media: ['Видео 0:42', 'Фото кота', 'Скан справки'],
    socials: ['Telegram', 'Instagram', 'LinkedIn'],
    links: ['маршрут рейса', 'ветсправка', 'смета'],
    needs: [
      { mode: 'money', label: 'Донат', value: '2 500 ₽ или любая сумма' },
      { mode: 'route', label: 'Маршрут', value: 'помочь с правилами перелета' },
      { mode: 'item', label: 'Вещь', value: 'переноска IATA на 2 дня' },
      { mode: 'contact', label: 'Контакт', value: 'ветклиника у аэропорта' }
    ],
    checks: ['Личность подтверждена', 'Документы совпали', 'История без дублей'],
    color: '#ec6b5f'
  },
  {
    id: 'neuro-project',
    name: 'Игорь, 34',
    title: 'Энцефалограф для школьной нейро-лаборатории',
    location: 'Казань',
    category: 'Проект / оборудование',
    target: 'прибор, эксперт по закупке, интро к б/у лабораториям',
    amount: 180000,
    funded: 62000,
    deadline: '11 дней',
    trust: 88,
    helpCredit: 61,
    risk: 'низкий',
    story:
      'Собираю диагностический стенд для кружка. Можно помочь деньгами, найти б/у прибор, проверить смету или познакомить с лабораторией, которая списывает оборудование.',
    media: ['Видео прототипа', 'PDF сметы'],
    socials: ['GitHub', 'Telegram', 'VK'],
    links: ['репозиторий', 'смета', 'письмо школы'],
    needs: [
      { mode: 'money', label: 'Сбор', value: '118 000 ₽ осталось' },
      { mode: 'contact', label: 'Интро', value: 'лаборатория / врач / поставщик' },
      { mode: 'item', label: 'Оборудование', value: 'б/у ЭЭГ или расходники' }
    ],
    checks: ['Смета приложена', 'Команда подтверждена', 'Похожих сборов нет'],
    color: '#2f8e6b'
  },
  {
    id: 'work-laptop',
    name: 'Марина, 41',
    title: 'Ноутбук и наставник для выхода на удаленку',
    location: 'Екатеринбург',
    category: 'Работа / техника',
    target: 'ноутбук, созвон по настройке, проверка договора',
    amount: 72000,
    funded: 19000,
    deadline: '6 дней',
    trust: 81,
    helpCredit: 24,
    risk: 'средний',
    story:
      'Прошла собеседование в поддержку. Нужен рабочий ноутбук, помощь с настройкой VPN/CRM и человек, который посмотрит договор до подписания.',
    media: ['Видео 1:10', 'Скрин оффера'],
    socials: ['Telegram', 'VK'],
    links: ['оффер', 'модель ноутбука'],
    needs: [
      { mode: 'money', label: 'Часть суммы', value: 'закрыть 53 000 ₽' },
      { mode: 'item', label: 'Ноутбук', value: 'б/у от 16 ГБ RAM' },
      { mode: 'contact', label: 'Эксперт', value: 'юрист или HR на 20 минут' }
    ],
    checks: ['Личность подтверждена', 'Оффер приложен', 'Чек после покупки обязателен'],
    color: '#3a7bd5'
  }
];

const myRequests = [
  { title: 'Билеты для переезда с котом', status: 'На проверке', score: 86, step: 'AI сверяет документы и ссылки', eta: '12 минут' },
  { title: 'Ноутбук для удаленной работы', status: 'Опубликовано', score: 93, step: 'В ленте 2 часа, 7 откликов', eta: 'активно' },
  { title: 'Оплата курса йоги', status: 'Отклонено', score: 18, step: 'Не проходит правила взаимопомощи', eta: 'можно исправить' }
];

const money = (value: number) => new Intl.NumberFormat('ru-RU').format(value);

function App() {
  const [screen, setScreen] = useState<Screen>('feed');
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<HelpMode>('money');
  const [credit, setCredit] = useState(142);
  const [helped, setHelped] = useState('');
  const active = requests[index % requests.length];
  const progress = useMemo(() => {
    if (!active.amount || !active.funded) return 0;
    return Math.min(100, Math.round((active.funded / active.amount) * 100));
  }, [active]);

  const nextCard = () => {
    setIndex((value) => value + 1);
    setHelped('');
    setMode('money');
  };

  return (
    <main className="app">
      <aside className="desktop-panel left-panel">
        <div className="brand-row">
          <div className="brand-mark"><HeartHandshake size={22} /></div>
          <div>
            <strong>DOBRO</strong>
            <span>помощь деньгами, делом, контактами</span>
          </div>
        </div>
        <StepList current={screen} onOpen={setScreen} />
      </aside>

      <section className="phone-shell">
        <div className="phone">
          <TopBar screen={screen} onBack={() => setScreen('feed')} onProfile={() => setScreen('profile')} credit={credit} />
          {screen === 'feed' && (
            <FeedScreen
              card={active}
              progress={progress}
              mode={mode}
              helped={helped}
              onMode={setMode}
              onSkip={nextCard}
              onSave={() => setHelped('Сохранено в список: можно вернуться позже')}
              onHelp={() => {
                const delta = mode === 'money' ? 3 : mode === 'route' ? 7 : mode === 'item' ? 6 : 5;
                setCredit((value) => value + delta);
                setHelped(`Отклик отправлен. +${delta} к кредиту помощи`);
                setTimeout(nextCard, 650);
              }}
            />
          )}
          {screen === 'create' && <CreateScreen onModerate={() => setScreen('status')} />}
          {screen === 'status' && <StatusScreen />}
          {screen === 'profile' && <ProfileScreen credit={credit} />}
          <BottomNav screen={screen} onOpen={setScreen} />
        </div>
      </section>

      <aside className="desktop-panel right-panel">
        <h2>Логика продукта</h2>
        <div className="logic-list">
          <LogicItem icon={HeartHandshake} title="Лента" text="Каждая карточка показывает просьбу, медиа, соцсети, ссылки, доверие и разные способы помочь." />
          <LogicItem icon={Plus} title="Объявление" text="Автор выбирает категорию, прикрепляет видео/фото, ссылки, соцсети и отмечает: деньги, вещи, логистика, контакт." />
          <LogicItem icon={ShieldCheck} title="Модерация" text="AI считает риск, проверяет дубли, документы, токсичный текст и отправляет спорные кейсы человеку." />
          <LogicItem icon={Star} title="Кредит помощи" text="Баллы копятся за полезные действия и влияют на видимость заявок, лимиты, доверие и будущую токенизацию." />
        </div>
      </aside>
    </main>
  );
}

function TopBar({ screen, onBack, onProfile, credit }: { screen: Screen; onBack: () => void; onProfile: () => void; credit: number }) {
  const title: Record<Screen, string> = {
    feed: 'Лента',
    create: 'Добавить',
    status: 'Статус',
    profile: 'Профиль'
  };

  return (
    <header className="topbar">
      {screen === 'feed' ? <div className="logo-dot"><HeartHandshake size={18} /></div> : <button className="icon-btn" onClick={onBack} aria-label="Назад"><ArrowLeft size={18} /></button>}
      <strong>{title[screen]}</strong>
      <button className="credit-pill" onClick={onProfile} aria-label="Профиль и кредит помощи"><Star size={16} />{credit}</button>
    </header>
  );
}

function FeedScreen({
  card,
  progress,
  mode,
  helped,
  onMode,
  onSkip,
  onSave,
  onHelp
}: {
  card: RequestCard;
  progress: number;
  mode: HelpMode;
  helped: string;
  onMode: (mode: HelpMode) => void;
  onSkip: () => void;
  onSave: () => void;
  onHelp: () => void;
}) {
  const visibleNeeds = card.needs.filter((need) => need.mode === mode || mode === 'money');
  const activeNeed = card.needs.find((need) => need.mode === mode) ?? card.needs[0];

  return (
    <div className="screen feed-screen">
      <div className="feed-header">
        <div>
          <h1>Кому помочь сейчас</h1>
          <p>Свайпай просьбы, но выбирай формат помощи.</p>
        </div>
        <div className="queue-count">23 рядом</div>
      </div>

      <article className="request-card structured-card" style={{ '--accent': card.color } as React.CSSProperties}>
        <div className="card-photo">
          <div className="photo-gradient" />
          <div className="category-chip">{card.category}</div>
          <div className="risk-chip"><ShieldCheck size={14} />AI риск: {card.risk}</div>
          <div className="media-stack">
            {card.media.map((item) => <span key={item}><Video size={13} />{item}</span>)}
          </div>
        </div>
        <div className="card-body">
          <div className="person-row">
            <div>
              <h2>{card.title}</h2>
              <p>{card.name} · {card.location}</p>
            </div>
            <div className="trust-score"><BadgeCheck size={18} />{card.trust}</div>
          </div>
          <p className="target">{card.target}</p>
          <p className="story">{card.story}</p>

          {card.amount && card.funded && (
            <>
              <div className="funding">
                <div>
                  <strong>{money(card.funded)} ₽</strong>
                  <span>из {money(card.amount)} ₽</span>
                </div>
                <div className="deadline"><Clock3 size={15} />{card.deadline}</div>
              </div>
              <div className="progress"><span style={{ width: `${progress}%` }} /></div>
            </>
          )}

          <div className="mode-tabs">
            {(Object.keys(helpModes) as HelpMode[]).map((key) => {
              const Icon = helpModes[key].icon;
              return (
                <button className={mode === key ? 'active' : ''} onClick={() => onMode(key)} key={key}>
                  <Icon size={15} />{helpModes[key].label}
                </button>
              );
            })}
          </div>

          <div className="need-box">
            <strong>{activeNeed.label}</strong>
            <span>{activeNeed.value}</span>
          </div>

          <div className="socials">
            {card.socials.map((social) => <span key={social}>{social}</span>)}
            {card.links.map((link) => <span className="link-chip" key={link}><Link size={12} />{link}</span>)}
          </div>
          <div className="checks">
            {card.checks.map((check) => <div key={check}><Check size={14} />{check}</div>)}
          </div>
          <div className="credit-note"><Star size={14} />Автор вложил {card.helpCredit} кредитов помощи в систему</div>
        </div>
      </article>

      <div className="swipe-buttons">
        <button className="round reject" onClick={onSkip} aria-label="Пропустить"><X size={24} /></button>
        <button className="round save" onClick={onSave} aria-label="Сохранить"><MessageCircle size={23} /></button>
        <button className="help-btn" onClick={onHelp}><HeartHandshake size={20} />Откликнуться</button>
      </div>
      {helped && <div className="toast">{helped}</div>}
    </div>
  );
}

function CreateScreen({ onModerate }: { onModerate: () => void }) {
  return (
    <div className="screen flow-screen create-screen">
      <h1>Новое объявление</h1>
      <p>Просьба должна объяснять ситуацию и показывать, чем можно помочь кроме денег.</p>

      <label>Категория
        <select defaultValue="relocation">
          <option value="medical">Медицина / операция</option>
          <option value="relocation">Переезд / животные</option>
          <option value="work">Работа / техника</option>
          <option value="project">Проект / оборудование</option>
        </select>
      </label>
      <label>Заголовок
        <input defaultValue="Нужно перевезти кота и документы в другую страну" />
      </label>
      <label>История
        <textarea defaultValue="Опишите, что случилось, почему это срочно, какие доказательства есть и как вы отчитаетесь после помощи." />
      </label>

      <section className="create-block">
        <div className="block-title"><Video size={17} />Медиа и доказательства</div>
        <div className="attach-grid">
          <button><Video size={18} />Видео</button>
          <button><FileCheck size={18} />Документ</button>
          <button><Link size={18} />Ссылка</button>
        </div>
      </section>

      <section className="create-block">
        <div className="block-title"><HeartHandshake size={17} />Что нужно</div>
        <div className="need-list">
          <label><input type="checkbox" defaultChecked /> Деньги на билеты или лечение</label>
          <label><input type="checkbox" defaultChecked /> Логистика: отвезти, встретить, провести</label>
          <label><input type="checkbox" defaultChecked /> Вещь: ноутбук, переноска, лекарства</label>
          <label><input type="checkbox" /> Контакт: врач, юрист, работодатель, волонтер</label>
        </div>
      </section>

      <section className="create-block">
        <div className="block-title"><UserRoundCheck size={17} />Соцсети автора</div>
        <div className="social-connect">
          <span>Telegram подключен</span>
          <span>Instagram ожидает</span>
          <span>LinkedIn ссылка</span>
        </div>
      </section>

      <button className="primary full" onClick={onModerate}>Отправить на модерацию</button>
    </div>
  );
}

function StatusScreen() {
  return (
    <div className="screen moderation-screen">
      <h1>Статус объявлений</h1>
      <p>Здесь видно, где заявка в пайплайне: AI-проверка, ручная модерация, публикация или доработка.</p>
      <div className="status-timeline">
        {myRequests.map((item, index) => (
          <article className="status-item" key={item.title}>
            <div className="status-index">{index + 1}</div>
            <div>
              <strong>{item.title}</strong>
              <span>{item.step}</span>
              <div className="status-meta">
                <b>{item.status}</b>
                <em>риск/качество {item.score}</em>
                <small>{item.eta}</small>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="warning">
        <ShieldCheck size={18} />
        <span>Модерация смотрит не только фрод: проверяются категория, срочность, соцсети, повторные сборы, токсичный текст, документы и реалистичность способа помощи.</span>
      </div>
    </div>
  );
}

function ProfileScreen({ credit }: { credit: number }) {
  return (
    <div className="screen flow-screen">
      <div className="profile-hero">
        <div className="profile-avatar">К</div>
        <h1>Кирилл</h1>
        <p>Проверенный участник · соцсети подключены · жалоб нет</p>
      </div>
      <div className="profile-grid">
        <div><strong>{credit}</strong><span>кредит помощи</span></div>
        <div><strong>92</strong><span>доверие</span></div>
        <div><strong>12</strong><span>помог</span></div>
        <div><strong>4</strong><span>отклика делом</span></div>
      </div>
      <section className="create-block">
        <div className="block-title"><Wallet size={17} />Баллы и будущая токенизация</div>
        <div className="score-row"><Star size={16} /><span>+7 за логистику или полезный контакт</span></div>
        <div className="score-row"><PackageCheck size={16} /><span>+6 за вещь, если автор подтвердил получение</span></div>
        <div className="score-row"><Banknote size={16} /><span>+3 за финансовую помощь</span></div>
      </section>
      <section className="create-block">
        <div className="block-title"><Activity size={17} />Влияние в системе</div>
        <p className="compact-copy">Высокий кредит поднимает лимиты заявок, ускоряет модерацию и может стать основой внутреннего токена или репутационного веса.</p>
      </section>
    </div>
  );
}

function LogicItem({ icon: Icon, title, text }: { icon: typeof HeartHandshake; title: string; text: string }) {
  return (
    <div className="logic-item">
      <Icon size={18} />
      <div>
        <strong>{title}</strong>
        <span>{text}</span>
      </div>
    </div>
  );
}

function StepList({ current, onOpen }: { current: Screen; onOpen: (screen: Screen) => void }) {
  const steps: Array<[Screen, string, string]> = [
    ['feed', 'Лента', 'просьбы и способы помочь'],
    ['create', 'Добавить', 'медиа, ссылки, соцсети, нужды'],
    ['status', 'Статус', 'модерация и публикация'],
    ['profile', 'Профиль', 'кредит помощи, рейтинг, соцсети']
  ];
  return (
    <nav className="step-list">
      {steps.map(([screen, label, desc], idx) => (
        <button className={current === screen ? 'active' : ''} onClick={() => onOpen(screen)} key={screen}>
          <span>{idx + 1}</span>
          <div><strong>{label}</strong><small>{desc}</small></div>
        </button>
      ))}
    </nav>
  );
}

function BottomNav({ screen, onOpen }: { screen: Screen; onOpen: (screen: Screen) => void }) {
  return (
    <nav className="bottom-nav">
      <button className={screen === 'feed' ? 'active' : ''} onClick={() => onOpen('feed')}><HeartHandshake size={18} />Лента</button>
      <button className={screen === 'create' ? 'active' : ''} onClick={() => onOpen('create')}><Plus size={18} />Добавить</button>
      <button className={screen === 'status' ? 'active' : ''} onClick={() => onOpen('status')}><ShieldCheck size={18} />Статус</button>
      <button className={screen === 'profile' ? 'active' : ''} onClick={() => onOpen('profile')}><UserRoundCheck size={18} />Профиль</button>
    </nav>
  );
}

export default App;
