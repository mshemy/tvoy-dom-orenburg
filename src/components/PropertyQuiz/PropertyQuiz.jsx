import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Users,
  Compass,
  Wallet,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  Send,
  Building,
  TreePine,
  TrendingUp,
  MapPin
} from 'lucide-react';
import './PropertyQuiz.css';

const QUIZ_STEPS = [
  {
    id: 1,
    title: 'Для кого вы выбираете недвижимость?',
    subtitle: 'Шаг 1 из 3 • Определим сценарий жизни и ключевые приоритеты',
    options: [
      {
        id: 'family',
        title: 'Семья с детьми',
        desc: 'Нужны школы, детские сады, парки и безопасные закрытые дворы',
        icon: Users,
        badge: 'Семейный комфорт',
        recommendedDistrict: 'Дзержинский'
      },
      {
        id: 'business',
        title: 'Деловой темп / Центр',
        desc: 'Важна близость к офисам, ресторанам, ВУЗам и набережной Урала',
        icon: Building,
        badge: 'Динамика города',
        recommendedDistrict: 'Центральный'
      },
      {
        id: 'countryside',
        title: 'Загородная жизнь и простор',
        desc: 'Свежий воздух, собственный участок, коттедж с гаражом и террасой',
        icon: TreePine,
        badge: 'Приватность и природа',
        recommendedDistrict: 'Оренбургский район (Пригород)'
      },
      {
        id: 'invest',
        title: 'Инвестиции и аренда',
        desc: 'Высокая ликвидность, быстрая окупаемость и надежное сохранение капитала',
        icon: TrendingUp,
        badge: 'Высокий доход',
        recommendedDistrict: 'Ленинский'
      }
    ]
  },
  {
    id: 2,
    title: 'Какой район Оренбурга вам ближе по духу?',
    subtitle: 'Шаг 2 из 3 • Локация определяет ритм каждого вашего дня',
    options: [
      {
        id: 'leninskiy',
        district: 'Ленинский',
        title: 'Ленинский район (ул. Чкалова, пр. Гагарина)',
        desc: 'Респектабельный район, набережная Урала, престижные лицеи и видовые ЖК',
        tag: 'Престиж и вид на Урал'
      },
      {
        id: 'dzerzhinskiy',
        district: 'Дзержинский',
        title: 'Дзержинский район / СВЖР (ул. Салмышская)',
        desc: 'Молодой динамичный район, ТРЦ КИТ, новые современные школы, 100% возвышенность',
        tag: 'Развитая инфраструктура'
      },
      {
        id: 'central',
        district: 'Центральный',
        title: 'Центральный район (ул. Советская, Терешковой)',
        desc: 'Исторический колорит Оренбурга, пешеходная Советская, театры и ВУЗы',
        tag: 'Сердце Оренбурга'
      },
      {
        id: 'suburb',
        district: 'Оренбургский район (Пригород)',
        title: 'Пригород Оренбурга (пос. Пригородный, Ростоши)',
        desc: 'Элитные посёлки, сосны, закрытые КП, 15 минут до центра по Загородному шоссе',
        tag: 'Элитный пригород'
      }
    ]
  },
  {
    id: 3,
    title: 'Планируемый диапазон бюджета',
    subtitle: 'Шаг 3 из 3 • Подберем только актуальные и проверенные объекты',
    options: [
      {
        id: 'budget-1',
        title: 'До 5 000 000 ₽',
        desc: 'Стартовое комфортное жилье, 1-2 комнатные квартиры',
        maxPrice: 5000000
      },
      {
        id: 'budget-2',
        title: 'От 5 000 000 до 9 000 000 ₽',
        desc: 'Просторные семейные квартиры 2-3 комнаты с ремонтом',
        maxPrice: 9000000
      },
      {
        id: 'budget-3',
        title: 'От 9 000 000 до 16 000 000 ₽',
        desc: 'Премиальные видовые квартиры и таунхаусы',
        maxPrice: 16000000
      },
      {
        id: 'budget-4',
        title: 'Более 16 000 000 ₽',
        desc: 'Эксклюзивные загородные резиденции и пентхаусы',
        maxPrice: ''
      }
    ]
  }
];

const DISTRICT_DETAILS = {
  'Ленинский': {
    title: 'Ленинский район (ЖК «Ривьера», ул. Чкалова, пр. Гагарина)',
    reason:
      'Идеально для ценителей панорамных видов и развитого центра. Район расположен на высоком плато, полностью безопасен от паводков, в шаговой доступности набережная Урала и Лицей №5.',
    safetyText: 'Абсолютная высота: 108–114 м над уровнем моря. Вне зоны паводка 2024 года.'
  },
  'Дзержинский': {
    title: 'Дзержинский район (СВЖР, ул. Салмышская, ТРЦ «КИТ»)',
    reason:
      'Лидер по семейной инфраструктуре Оренбурга: новые школы с бассейнами, детские поликлиники, парки и широкие проспекты. Самая высокая точка города, 100% защита от паводков.',
    safetyText: 'Наивысшая гео-отметка города (более 120 м). Полная гео-безопасность.'
  },
  'Центральный': {
    title: 'Центральный район (ул. Советская, ул. Терешковой)',
    reason:
      'Сердце культурной и деловой жизни Оренбурга. Все административные центры, рестораны и ВУЗы рядом, минимальное время на дорогу без пробок.',
    safetyText: 'Исторический центр города на высоком берегу. Вне зоны подтоплений.'
  },
  'Оренбургский район (Пригород)': {
    title: 'Посёлок Пригородный и пос. Ростоши',
    reason:
      'Главный загородный оазис оренбургской элиты. Свежий сосновый воздух, тишина, европейская архитектура и быстрый выезд на Нежинское и Загородное шоссе.',
    safetyText: 'Верхняя терраса коттеджных посёлков, на возвышенности.'
  }
};

const PropertyQuiz = ({ properties = [], onSubmitCallback }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({
    lifestyle: null,
    district: null,
    budget: null
  });

  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSelectOption = (key, value) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(4); // Результат
    }
  };

  const selectedDistrictName = answers.district?.district || answers.lifestyle?.recommendedDistrict || 'Ленинский';
  const selectedBudgetLimit = answers.budget?.maxPrice;

  // Подсчет подходящих объектов из текущей базы
  const matchingProperties = useMemo(() => {
    return properties.filter((p) => {
      const matchDistrict = !selectedDistrictName || p.district.includes(selectedDistrictName.replace(' район', ''));
      const matchPrice = !selectedBudgetLimit || p.price <= selectedBudgetLimit;
      return matchDistrict && matchPrice;
    });
  }, [properties, selectedDistrictName, selectedBudgetLimit]);

  const handleReset = () => {
    setCurrentStep(1);
    setAnswers({ lifestyle: null, district: null, budget: null });
    setIsSubmitted(false);
    setPhone('');
  };

  const handleSendToManager = (e) => {
    e.preventDefault();
    if (!phone.trim()) return;

    if (onSubmitCallback) {
      onSubmitCallback({
        name: `Клиент (Квиз: ${answers.lifestyle?.title || 'Подбор'})`,
        phone: phone.trim(),
        topic: `Квиз-подбор: ${selectedDistrictName}, бюджет ${answers.budget?.title || 'любой'}`,
        office: selectedDistrictName,
        message: `Результаты онлайн-теста: Сценарий: ${answers.lifestyle?.title}, Район: ${selectedDistrictName}, Бюджет: ${answers.budget?.title}. Подобрано объектов в базе: ${matchingProperties.length}.`
      });
    }

    setIsSubmitted(true);
  };

  const handleGoToCatalog = () => {
    const params = new URLSearchParams();
    if (selectedDistrictName) params.set('district', selectedDistrictName);
    if (selectedBudgetLimit) params.set('maxPrice', selectedBudgetLimit);
    navigate(`/catalog?${params.toString()}`);
  };

  const districtInfo = DISTRICT_DETAILS[selectedDistrictName] || DISTRICT_DETAILS['Ленинский'];

  return (
    <div className="property-quiz-card">
      <div className="quiz-header">
        <div className="quiz-badge">
          <Sparkles size={14} />
          <span>Умный онлайн-подбор недвижимости</span>
        </div>
        <h2 className="quiz-title">
          {currentStep <= 3
            ? QUIZ_STEPS[currentStep - 1].title
            : 'Ваш персональный результат подбора'}
        </h2>
        <p className="quiz-subtitle">
          {currentStep <= 3
            ? QUIZ_STEPS[currentStep - 1].subtitle
            : 'На основе ваших ответов экспертная система агентства «Твой дом» сформировала персональный план:'}
        </p>

        {/* Progress Bar */}
        <div className="quiz-progress-bar">
          <div
            className="quiz-progress-fill"
            style={{ width: `${(currentStep / 4) * 100}%` }}
          />
        </div>
      </div>

      <div className="quiz-body">
        {/* Step 1: Lifestyle / Goal */}
        {currentStep === 1 && (
          <div className="quiz-grid animate-fade-in">
            {QUIZ_STEPS[0].options.map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className="quiz-option-card"
                  onClick={() => handleSelectOption('lifestyle', opt)}
                >
                  <div className="quiz-option-top">
                    <span className="quiz-pill-badge">{opt.badge}</span>
                    <div className="quiz-icon-circle">
                      <Icon size={22} />
                    </div>
                  </div>
                  <h3>{opt.title}</h3>
                  <p>{opt.desc}</p>
                  <span className="quiz-select-arrow">
                    Выбрать <ArrowRight size={15} />
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 2: District */}
        {currentStep === 2 && (
          <div className="quiz-grid animate-fade-in">
            {QUIZ_STEPS[1].options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="quiz-option-card"
                onClick={() => handleSelectOption('district', opt)}
              >
                <div className="quiz-option-top">
                  <span className="quiz-pill-badge">{opt.tag}</span>
                  <div className="quiz-icon-circle">
                    <MapPin size={20} />
                  </div>
                </div>
                <h3>{opt.title}</h3>
                <p>{opt.desc}</p>
                <span className="quiz-select-arrow">
                  Выбрать <ArrowRight size={15} />
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Step 3: Budget */}
        {currentStep === 3 && (
          <div className="quiz-grid animate-fade-in">
            {QUIZ_STEPS[2].options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="quiz-option-card"
                onClick={() => handleSelectOption('budget', opt)}
              >
                <div className="quiz-option-top">
                  <div className="quiz-icon-circle">
                    <Wallet size={20} />
                  </div>
                </div>
                <h3>{opt.title}</h3>
                <p>{opt.desc}</p>
                <span className="quiz-select-arrow">
                  Рассчитать результат <ArrowRight size={15} />
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Step 4: Final Personalized Result */}
        {currentStep === 4 && (
          <div className="quiz-result-view animate-fade-in">
            <div className="result-main-card">
              <div className="result-hero-top">
                <div className="result-recommendation-badge">
                  <CheckCircle2 size={16} /> Рекомендованный район
                </div>
                <h3>{districtInfo.title}</h3>
                <p className="result-reason-text">{districtInfo.reason}</p>
              </div>

              {/* Geo-Safety Highlight */}
              <div className="result-safety-box">
                <ShieldCheck size={22} className="safety-box-icon" />
                <div>
                  <strong>Гарантия безопасности территории (паводок-2024):</strong>
                  <span>{districtInfo.safetyText}</span>
                </div>
              </div>

              {/* Match Counter */}
              <div className="result-stats-row">
                <div className="result-stat-item">
                  <span className="result-stat-value">
                    {matchingProperties.length > 0 ? matchingProperties.length : properties.length}
                  </span>
                  <span className="result-stat-label">
                    готовых объектов в Оренбурге под ваши параметры
                  </span>
                </div>
                <div className="result-stat-item">
                  <span className="result-stat-value">0 ₽</span>
                  <span className="result-stat-label">
                    комиссия при покупке новостроек в агентстве
                  </span>
                </div>
              </div>

              <div className="result-actions-row">
                <button
                  type="button"
                  className="btn btn-gold btn-lg"
                  onClick={handleGoToCatalog}
                >
                  Смотреть подходящие объекты ({matchingProperties.length > 0 ? matchingProperties.length : properties.length})
                  <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleReset}
                >
                  <RotateCcw size={15} /> Пройти заново
                </button>
              </div>
            </div>

            {/* Quick Consultation / Messenger Sending */}
            <div className="result-sidebar-card">
              <div className="result-sidebar-header">
                <div className="sidebar-icon-circle">
                  <Send size={20} />
                </div>
                <h4>Получить персональную закрытую подборку</h4>
                <p>
                  Пришлем подборку проверенных квартир в Оренбурге с контактами собственников и планировками в WhatsApp или Telegram.
                </p>
              </div>

              {isSubmitted ? (
                <div className="quiz-success-alert">
                  <CheckCircle2 size={24} />
                  <div>
                    <strong>Заявка принята!</strong>
                    <p>Эксперт агентства подготовит персональный файл подборки и свяжется с вами.</p>
                  </div>
                </div>
              ) : (
                <form className="quiz-callback-form" onSubmit={handleSendToManager}>
                  <div className="form-group">
                    <label className="form-label">Ваш номер телефона *</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="+7 (922) 000-00-00"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-block">
                    Получить подборку бесплатно
                  </button>
                  <span className="quiz-disclaimer">
                    Без спама. Только реальные объекты и проверенные документы.
                  </span>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyQuiz;
