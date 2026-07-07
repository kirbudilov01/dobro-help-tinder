import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Banknote,
  Check,
  ChevronRight,
  Clock3,
  Fingerprint,
  HeartHandshake,
  MessageCircle,
  Plus,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
  X
} from 'lucide-react';
import { useMemo, useState } from 'react';

type Screen = 'feed' | 'onboarding' | 'create' | 'moderation' | 'profile';

type RequestCard = {
  name: string;
  title: string;
  location: string;
  category: string;
  amount: number;
  funded: number;
  deadline: string;
  trust: number;
  risk: 'низкий' | 'средний';
  story: string;
  socials: string[];
  checks: string[];
  color: string;
};

const requests: RequestCard[] = [
  {
    name: 'Алина, 29',
    title: 'Билеты в Тбилиси для срочного переезда',
    location: 'Москва',
    category: 'Экстренный выезд',
    amount: 48000,
    funded: 31000,
    deadline: '18 часов',
    trust: 94,
    risk: 'низкий',
    story:
      'Рабочая виза одобрена, но дата вылета сдвинулась. Нужны билеты и багаж, после зарплаты верну часть донатов в общий фонд.',
    socials: ['Telegram', 'Instagram', 'LinkedIn'],
    checks: ['Документы совпали', 'Соцсети живые', 'История без дублей'],
    color: '#ec6b5f'
  },
  {
    name: 'Игорь, 34',
    title: 'Энцефалограф для нейро-проекта',
    location: 'Казань',
    category: 'Проект / оборудование',
    amount: 180000,
    funded: 62000,
    deadline: '11 дней',
    trust: 88,
    risk: 'низкий',
    story:
      'Собираю недорогой диагностический стенд для школьной лаборатории. Есть команда, черновой прототип и смета на прибор.',
    socials: ['GitHub', 'Telegram', 'VK'],
    checks: ['Смета приложена', 'Команда подтверждена', 'Похожих сборов нет'],
    color: '#2f8e6b'
  },
  {
    name: 'Марина, 41',
    title: 'Ноутбук для выхода на удаленную работу',
    location: 'Екатеринбург',
    category: 'Работа / техника',
    amount: 72000,
    funded: 19000,
    deadline: '6 дней',
    trust: 81,
    risk: 'средний',
    story:
      'Прошла собеседование в поддержку, но нужен ноутбук. Готова выкладывать чеки, договор и прогресс первого месяца.',
    socials: ['Telegram', 'VK'],
    checks: ['Личность подтверждена', 'Нужна ручная проверка чека'],
    color: '#3a7bd5'
  }
];

const moderationItems = [
  { label: 'Операция ребенку', status: 'approve', score: 97, reason: 'медицинские документы, совпадение ФИО, нет дублей' },
  { label: 'Билет в другую страну', status: 'approve', score: 91, reason: 'валидный маршрут, реальные соцсети, срочный дедлайн' },
  { label: 'На йогу и личный уход', status: 'reject', score: 22, reason: 'не проходит категорию взаимопомощи, низкая срочность' },
  { label: 'Стартап без сметы', status: 'review', score: 58, reason: 'есть соцсети, но нет бюджета и доказательств расходов' }
];

const money = (value: number) => new Intl.NumberFormat('ru-RU').format(value);

function App() {
  const [screen, setScreen] = useState<Screen>('feed');
  const [index, setIndex] = useState(0);
  const [helped, setHelped] = useState(0);
  const [amount, setAmount] = useState(2500);
  const active = requests[index % requests.length];

  const progress = useMemo(() => Math.min(100, Math.round((active.funded / active.amount) * 100)), [active]);

  const nextCard = () => setIndex((value) => value + 1);

  return (
    <main className="app">
      <aside className="desktop-panel left-panel">
        <div className="brand-row">
          <div className="brand-mark"><HeartHandshake size={22} /></div>
          <div>
            <strong>DOBRO</strong>
            <span>фонд взаимной помощи</span>
          </div>
        </div>
        <StepList current={screen} onOpen={setScreen} />
      </aside>

      <section className="phone-shell">
        <div className="phone">
          <TopBar screen={screen} onBack={() => setScreen('feed')} onProfile={() => setScreen('profile')} />
          {screen === 'feed' && (
            <FeedScreen
              card={active}
              progress={progress}
              amount={amount}
              helped={helped}
              onAmount={setAmount}
              onSkip={nextCard}
              onSave={nextCard}
              onHelp={() => {
                setHelped((value) => value + amount);
                nextCard();
              }}
              onCreate={() => setScreen('create')}
              onModeration={() => setScreen('moderation')}
            />
          )}
          {screen === 'onboarding' && <OnboardingScreen onDone={() => setScreen('feed')} />}
          {screen === 'create' && <CreateScreen onModerate={() => setScreen('moderation')} />}
          {screen === 'moderation' && <ModerationScreen />}
          {screen === 'profile' && <ProfileScreen />}
          <BottomNav screen={screen} onOpen={setScreen} />
        </div>
      </section>

      <aside className="desktop-panel right-panel">
        <h2>Шаги MVP</h2>
        <ol className="roadmap">
          <li><span>1</span>Онбординг: телефон, соцсети, документы, платежный профиль.</li>
          <li><span>2</span>Публикация заявки: категория, сумма, дедлайн, фото, чеки.</li>
          <li><span>3</span>AI-модерация: отсев мусора, дублей, низкой срочности и мошенничества.</li>
          <li><span>4</span>Свайп-лента: пропустить, сохранить, помочь суммой.</li>
          <li><span>5</span>Комиссия сервиса и прозрачный отчет по закрытым сборам.</li>
        </ol>
        <div className="voice-note">
          <Sparkles size={18} />
          <p>Из voice: “прям как в Tinder”, “видит описание, ситуацию, фото”, “сумма перевода”, “нам процент”, “пусть AI чекает”.</p>
        </div>
      </aside>
    </main>
  );
}

function TopBar({ screen, onBack, onProfile }: { screen: Screen; onBack: () => void; onProfile: () => void }) {
  const title: Record<Screen, string> = {
    feed: 'DOBRO',
    onboarding: 'Проверка',
    create: 'Новая просьба',
    moderation: 'AI-модерация',
    profile: 'Профиль'
  };

  return (
    <header className="topbar">
      {screen === 'feed' ? <div className="logo-dot"><HeartHandshake size={18} /></div> : <button className="icon-btn" onClick={onBack} aria-label="Назад"><ArrowLeft size={18} /></button>}
      <strong>{title[screen]}</strong>
      <button className="avatar-btn" onClick={onProfile} aria-label="Профиль"><UserRoundCheck size={18} /></button>
    </header>
  );
}

function FeedScreen({
  card,
  progress,
  amount,
  helped,
  onAmount,
  onSkip,
  onSave,
  onHelp,
  onCreate,
  onModeration
}: {
  card: RequestCard;
  progress: number;
  amount: number;
  helped: number;
  onAmount: (value: number) => void;
  onSkip: () => void;
  onSave: () => void;
  onHelp: () => void;
  onCreate: () => void;
  onModeration: () => void;
}) {
  return (
    <div className="screen feed-screen">
      <div className="feed-actions">
        <button onClick={onCreate}><Plus size={16} />Создать</button>
        <button onClick={onModeration}><ShieldCheck size={16} />Модерация</button>
      </div>

      <article className="request-card" style={{ '--accent': card.color } as React.CSSProperties}>
        <div className="card-photo">
          <div className="photo-gradient" />
          <div className="category-chip">{card.category}</div>
          <div className="risk-chip"><ShieldCheck size={14} />AI риск: {card.risk}</div>
        </div>
        <div className="card-body">
          <div className="person-row">
            <div>
              <h1>{card.title}</h1>
              <p>{card.name} · {card.location}</p>
            </div>
            <div className="trust-score"><BadgeCheck size={18} />{card.trust}</div>
          </div>
          <p className="story">{card.story}</p>
          <div className="funding">
            <div>
              <strong>{money(card.funded)} ₽</strong>
              <span>из {money(card.amount)} ₽</span>
            </div>
            <div className="deadline"><Clock3 size={15} />{card.deadline}</div>
          </div>
          <div className="progress"><span style={{ width: `${progress}%` }} /></div>
          <div className="socials">
            {card.socials.map((social) => <span key={social}>{social}</span>)}
          </div>
          <div className="checks">
            {card.checks.map((check) => <div key={check}><Check size={14} />{check}</div>)}
          </div>
        </div>
      </article>

      <div className="donate-box">
        <div className="donate-head">
          <span>Сумма помощи</span>
          <strong>{money(amount)} ₽</strong>
        </div>
        <input
          type="range"
          min="500"
          max="15000"
          step="500"
          value={amount}
          onChange={(event) => onAmount(Number(event.target.value))}
        />
        <div className="commission"><Banknote size={15} />Комиссия сервиса 5% показывается перед оплатой</div>
      </div>

      <div className="swipe-buttons">
        <button className="round reject" onClick={onSkip} aria-label="Пропустить"><X size={24} /></button>
        <button className="round save" onClick={onSave} aria-label="Сохранить"><MessageCircle size={23} /></button>
        <button className="help-btn" onClick={onHelp}><HeartHandshake size={20} />Помочь</button>
      </div>
      {helped > 0 && <div className="toast">Вы уже направили {money(helped)} ₽ в общий поток помощи</div>}
    </div>
  );
}

function OnboardingScreen({ onDone }: { onDone: () => void }) {
  return (
    <div className="screen flow-screen">
      <h1>Докажи, что ты настоящий человек</h1>
      <p>Короткая проверка снижает мусорные заявки и повышает доверие к сбору.</p>
      {[
        ['Телефон и Telegram', 'быстрый вход и антиспам'],
        ['Соцсети', 'живой профиль, история, пересечения'],
        ['Документы', 'только для модерации и платежей'],
        ['Платежный профиль', 'получение помощи и отчеты']
      ].map(([title, text], idx) => (
        <div className="verify-row" key={title}>
          <div>{idx < 2 ? <Check size={17} /> : <Fingerprint size={17} />}</div>
          <section>
            <strong>{title}</strong>
            <span>{text}</span>
          </section>
          <ChevronRight size={17} />
        </div>
      ))}
      <button className="primary full" onClick={onDone}>Пройти демо-проверку</button>
    </div>
  );
}

function CreateScreen({ onModerate }: { onModerate: () => void }) {
  return (
    <div className="screen flow-screen">
      <h1>Опиши ситуацию</h1>
      <p>Форма собирает ровно то, что нужно для доверия: цель, сумма, срок, доказательства и план отчета.</p>
      <label>Категория
        <select defaultValue="medical">
          <option value="medical">Медицина / операция</option>
          <option value="travel">Экстренный выезд</option>
          <option value="work">Ноутбук / работа</option>
          <option value="project">Проект / оборудование</option>
        </select>
      </label>
      <label>Заголовок
        <input defaultValue="Нужно срочно купить билеты в другую страну" />
      </label>
      <label>Сумма
        <input defaultValue="48000 ₽" />
      </label>
      <label>Доказательства
        <textarea defaultValue="Прикладываю маршрут, скрин визы, соцсети и обещаю отчет после покупки." />
      </label>
      <button className="primary full" onClick={onModerate}>Отправить на AI-модерацию</button>
    </div>
  );
}

function ModerationScreen() {
  return (
    <div className="screen moderation-screen">
      <h1>Автопроверка заявок</h1>
      <p>AI отсеивает очевидный мусор, фрод, дубли и несоответствие категориям. Пограничные случаи уходят человеку.</p>
      <div className="mod-summary">
        <div><strong>74%</strong><span>решаются автоматом</span></div>
        <div><strong>5%</strong><span>комиссия с помощи</span></div>
      </div>
      {moderationItems.map((item) => (
        <article className={`mod-item ${item.status}`} key={item.label}>
          <div>
            <strong>{item.label}</strong>
            <span>{item.reason}</span>
          </div>
          <b>{item.score}</b>
        </article>
      ))}
      <div className="warning">
        <AlertTriangle size={18} />
        <span>Запретить: развлечения вместо помощи, интим/трэш-просьбы, повторы сборов, неподтвержденные меддокументы, агрессивные манипуляции.</span>
      </div>
    </div>
  );
}

function ProfileScreen() {
  return (
    <div className="screen flow-screen">
      <div className="profile-hero">
        <div className="profile-avatar">К</div>
        <h1>Кирилл</h1>
        <p>Проверенный участник · рейтинг доверия 92</p>
      </div>
      <div className="profile-grid">
        <div><strong>12</strong><span>помог</span></div>
        <div><strong>3</strong><span>сохранил</span></div>
        <div><strong>0</strong><span>жалоб</span></div>
      </div>
      <button className="primary full">Подключить еще соцсеть</button>
    </div>
  );
}

function StepList({ current, onOpen }: { current: Screen; onOpen: (screen: Screen) => void }) {
  const steps: Array<[Screen, string, string]> = [
    ['onboarding', 'Онбординг', 'соцсети, личность, платежи'],
    ['create', 'Заявка', 'категория, сумма, доказательства'],
    ['moderation', 'AI-модерация', 'фрод, мусор, ручной review'],
    ['feed', 'Свайпы', 'пропустить, сохранить, помочь'],
    ['profile', 'Доверие', 'рейтинг и история участия']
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
      <button className={screen === 'onboarding' ? 'active' : ''} onClick={() => onOpen('onboarding')}><Fingerprint size={18} />Вход</button>
      <button className={screen === 'feed' ? 'active' : ''} onClick={() => onOpen('feed')}><HeartHandshake size={18} />Лента</button>
      <button className={screen === 'create' ? 'active' : ''} onClick={() => onOpen('create')}><Plus size={18} />Заявка</button>
      <button className={screen === 'moderation' ? 'active' : ''} onClick={() => onOpen('moderation')}><ShieldCheck size={18} />AI</button>
    </nav>
  );
}

export default App;
