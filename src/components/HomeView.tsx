import { useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ActiveScreen, Agent, CityName, Property } from '../types';
import { formatPKR, formatPKRShort } from '../lib/format';
import { markSharedCover } from '../lib/viewTransition';
import { ScrollReveal } from './AnimatedSection';
import CityArt from './ui/CityArt';
import DuskScene from './ui/DuskScene';
import PropertyCard from './ui/PropertyCard';
import SafeImage from './ui/SafeImage';
import { PropertyCardSkeleton } from './ui/Skeletons';

interface HomeViewProps {
  properties: Property[];
  agents: Agent[];
  onSelectProperty: (propertyId: string) => void;
  onToggleInterest: (propertyId: string) => void;
  onSearch: (city: string, type: string, maxPrice: number | null) => void;
  onNavigate: (screen: ActiveScreen) => void;
  isLoading: boolean;
  isDark: boolean;
}

const CRORE = 10_000_000;
const EASE = [0.22, 1, 0.36, 1] as const;

const steps = [
  { title: 'Search', body: 'Filter by city, type, budget and size until the shortlist is yours.' },
  { title: 'Shortlist', body: 'Save the homes you like and the listing advisor sees that you are interested.' },
  { title: 'Visit', body: 'Pick a date and time on the property page and see the place in person.' },
  { title: 'Close', body: 'Agree the price with your advisor and complete the paperwork together.' },
];

const cities: Array<{ name: CityName; blurb: string }> = [
  { name: 'Lahore', blurb: 'DHA, Gulberg, Bahria Town' },
  { name: 'Islamabad', blurb: 'F-7, E-7, Blue Area' },
];

/** Headline that rises line by line from behind a mask. */
function Headline({ lines }: { lines: string[] }) {
  const reduce = useReducedMotion();
  return (
    <h1 className="font-display text-[clamp(2.6rem,6.2vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-white">
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className="block"
            initial={reduce ? false : { y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 + index * 0.1, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function SearchBar({ onSearch }: { onSearch: HomeViewProps['onSearch'] }) {
  const [city, setCity] = useState('All');
  const [type, setType] = useState('All');
  const [budget, setBudget] = useState('');

  const fields = [
    {
      id: 'hero-city',
      label: 'City',
      value: city,
      onChange: setCity,
      options: [['All', 'Any city'], ['Lahore', 'Lahore'], ['Islamabad', 'Islamabad']],
    },
    {
      id: 'hero-type',
      label: 'Type',
      value: type,
      onChange: setType,
      options: [['All', 'Any type'], ['House', 'House or villa'], ['Apartment', 'Apartment'], ['Commercial', 'Commercial']],
    },
    {
      id: 'hero-budget',
      label: 'Budget',
      value: budget,
      onChange: setBudget,
      options: [['', 'Any budget'], ['5', 'Up to 5 Cr'], ['10', 'Up to 10 Cr'], ['20', 'Up to 20 Cr'], ['30', 'Up to 30 Cr']],
    },
  ];

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(city, type, budget ? Number(budget) * CRORE : null);
      }}
      className="rounded-3xl bg-surface p-3 shadow-[var(--shadow-lifted)] grid gap-1 md:grid-cols-[1fr_1fr_1fr_auto] md:items-center"
    >
      {fields.map((field) => (
        <div key={field.id} className="rounded-2xl px-4 py-2.5 transition-colors hover:bg-surface-container-low">
          <label htmlFor={field.id} className="block text-[13px] text-on-surface-muted">
            {field.label}
          </label>
          <select
            id={field.id}
            value={field.value}
            onChange={(event) => field.onChange(event.target.value)}
            className="w-full bg-transparent py-1 text-base font-semibold text-on-surface cursor-pointer !bg-[position:right_0_center]"
          >
            {field.options.map(([value, label]) => (
              <option key={value} value={value} className="bg-surface text-on-surface">
                {label}
              </option>
            ))}
          </select>
        </div>
      ))}
      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-5 text-base font-semibold text-on-primary transition-colors hover:bg-primary-hover active:scale-[0.98] cursor-pointer"
      >
        <Search className="w-5 h-5" aria-hidden="true" />
        Search
      </button>
    </form>
  );
}

/** Drag a budget and watch the live listings it reaches. */
function BudgetExplorer({
  properties,
  onSelectProperty,
  onSearch,
}: Pick<HomeViewProps, 'properties' | 'onSelectProperty' | 'onSearch'>) {
  const reduce = useReducedMotion();
  const [budget, setBudget] = useState(12);

  const within = useMemo(
    () =>
      properties
        .filter((p) => p.priceRaw > 0 && p.priceRaw <= budget * CRORE)
        .sort((a, b) => b.priceRaw - a.priceRaw),
    [properties, budget],
  );
  const shown = within.slice(0, 4);

  return (
    <section className="dark relative overflow-hidden bg-cobalt-deep" aria-labelledby="budget-heading">
      <div
        className="jali absolute inset-0 text-white/[0.07]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-28 grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 lg:col-span-5">
          <h2 id="budget-heading" className="text-display-sm md:text-display-md text-white">
            What does your budget buy?
          </h2>

          <p className="mt-10 font-display text-[clamp(3.5rem,8vw,6rem)] font-semibold leading-none tracking-[-0.03em] text-white">
            {budget} <span className="text-[0.5em] text-tile">crore</span>
          </p>

          <input
            id="budget-slider"
            type="range"
            min={1}
            max={45}
            value={budget}
            onChange={(event) => setBudget(Number(event.target.value))}
            aria-label="Budget in crore rupees"
            aria-valuetext={`${budget} crore rupees`}
            style={{
              background: `linear-gradient(90deg, var(--color-tile) ${((budget - 1) / 44) * 100}%, rgb(255 255 255 / 0.2) 0)`,
            }}
            className="budget-slider mt-8 w-full cursor-pointer"
          />

          <p className="mt-6 text-body-lg text-on-surface-variant" aria-live="polite">
            {within.length === 0
              ? 'Nothing at this price yet. Try a little higher.'
              : `${within.length} of ${properties.length} live listings are within reach.`}
          </p>

          <button
            type="button"
            onClick={() => onSearch('All', 'All', budget * CRORE)}
            className="cta mt-8 inline-flex items-center gap-2.5 rounded-2xl bg-white px-7 py-4 text-base font-semibold text-cobalt-deep active:scale-[0.98] cursor-pointer"
          >
            See them all
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <ul className="min-w-0 lg:col-span-7 grid grid-cols-[minmax(0,1fr)] content-start gap-3 lg:min-h-[31rem]">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((property) => (
              <motion.li
                key={property.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduce ? 0 : -40 }}
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              >
                <button
                  type="button"
                  onClick={(event) => {
                    markSharedCover(event.currentTarget.querySelector<HTMLElement>('[data-cover]'));
                    onSelectProperty(property.id);
                  }}
                  className="group w-full flex items-center gap-4 sm:gap-6 rounded-3xl bg-[#1d3080] p-3 pr-5 text-left transition-colors hover:bg-[#27409f] cursor-pointer"
                >
                  <span data-cover className="block flex-shrink-0 rounded-2xl overflow-hidden">
                    <SafeImage
                      src={property.image}
                      alt=""
                      fallbackLabel={property.title}
                      wrapperClassName="w-24 h-20 sm:w-36 sm:h-24"
                      className="w-full h-full object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-grow">
                    <span className="block truncate text-title-md font-semibold text-white">{property.title}</span>
                    <span className="block truncate text-body-sm text-on-surface-variant">{property.address}</span>
                  </span>
                  <span className="font-display text-title-lg font-semibold text-white whitespace-nowrap">
                    {formatPKRShort(property.priceRaw, property.priceFormatted)}
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}

function Steps() {
  const ref = useRef<HTMLOListElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.55'] });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section
      className="mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-28 grid gap-12 lg:grid-cols-12"
      aria-labelledby="steps-heading"
    >
      <div className="lg:col-span-5">
        <h2
          id="steps-heading"
          className="lg:sticky lg:top-32 text-display-sm md:text-display-md text-on-surface max-w-md"
        >
          From first search to signed papers
        </h2>
      </div>

      <ol ref={ref} className="relative lg:col-span-7 space-y-12 md:space-y-16">
        <span className="absolute left-[23px] top-6 bottom-6 w-0.5 bg-outline-variant" aria-hidden="true" />
        <motion.span
          style={{ scaleY: reduce ? 1 : drawn }}
          className="absolute left-[23px] top-6 bottom-6 w-0.5 origin-top bg-tile"
          aria-hidden="true"
        />
        {steps.map((step) => (
          <li key={step.title} className="relative flex gap-6 md:gap-10">
            <motion.svg
              viewBox="0 0 48 48"
              initial={reduce ? false : { rotate: -90, scale: 0.5 }}
              whileInView={{ rotate: 0, scale: 1 }}
              viewport={{ once: true, margin: '-25% 0px' }}
              transition={{ duration: 0.8, ease: EASE }}
              className="w-12 h-12 flex-shrink-0"
              aria-hidden="true"
            >
              <path d="M9 9h30v30H9z" fill="var(--color-cobalt)" />
              <path d="M24 2.800 45.200 24 24 45.200 2.800 24z" fill="var(--color-cobalt)" />
              <circle cx="24" cy="24" r="7" fill="var(--color-tile)" />
            </motion.svg>
            <div className="pt-1">
              <h3 className="text-headline-md text-on-surface">{step.title}</h3>
              <p className="mt-2 text-body-lg text-on-surface-variant max-w-md">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function HomeView({
  properties,
  agents,
  onSelectProperty,
  onToggleInterest,
  onSearch,
  onNavigate,
  isLoading,
  isDark,
}: HomeViewProps) {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });

  const featured = useMemo(() => {
    const premium = properties.filter((p) => p.isPremium || p.priceRaw >= 100_000_000);
    return (premium.length >= 3 ? premium : properties).slice(0, 9);
  }, [properties]);

  const cityStats = useMemo(
    () =>
      cities.map((city) => {
        const matches = properties.filter((p) => p.city === city.name);
        const highest = Math.max(0, ...matches.map((p) => p.priceRaw || 0));
        return { ...city, count: matches.length, upTo: highest > 0 ? formatPKR(highest) : null };
      }),
    [properties],
  );

  const agentById = useMemo(() => new Map(agents.map((agent) => [agent.id, agent])), [agents]);

  const scrollTrack = (direction: 1 | -1) => {
    const node = trackRef.current;
    const card = node?.querySelector<HTMLElement>('[data-card]');
    if (!node || !card) return;
    node.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div>
      {/* Hero: slides under the fixed header */}
      <section ref={heroRef} className="relative -mt-[4.75rem] isolate">
        <DuskScene progress={scrollYProgress} isDark={isDark} />
        <div className="relative mx-auto max-w-[1440px] px-5 md:px-10 min-h-[46rem] lg:min-h-[max(40rem,calc(100svh-4.5rem))] pt-32 pb-40">
          <Headline lines={['Come home', 'to the hills.', 'Or the old city.']} />
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
          >
            <p className="mt-6 max-w-md text-[1.125rem] leading-relaxed text-white">
              Houses, apartments and commercial spaces in Islamabad and Lahore, each with a licensed
              advisor you can call by name.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('Properties')}
              className="cta mt-8 inline-flex items-center gap-2.5 rounded-2xl bg-white px-7 py-4 text-base font-semibold text-cobalt-deep active:scale-[0.98] cursor-pointer"
            >
              {properties.length > 0 ? `Browse ${properties.length} listings` : 'Browse listings'}
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </section>

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 md:px-10 -mt-5 md:-mt-14">
        <SearchBar onSearch={onSearch} />
      </div>

      {/* Featured */}
      <section className="py-20 md:py-28 overflow-hidden" aria-labelledby="featured-heading">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 flex flex-wrap items-end justify-between gap-5">
          <h2 id="featured-heading" className="text-display-sm md:text-display-md text-on-surface">
            Featured this week
          </h2>
          <div className="flex items-center gap-2">
            {([-1, 1] as const).map((direction) => (
              <button
                key={direction}
                type="button"
                onClick={() => scrollTrack(direction)}
                aria-label={direction === 1 ? 'Next properties' : 'Previous properties'}
                className="grid place-items-center w-12 h-12 rounded-full bg-surface-container text-on-surface transition-colors hover:bg-primary hover:text-on-primary active:scale-90 cursor-pointer"
              >
                {direction === 1 ? (
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        </div>

        {!isLoading && featured.length === 0 ? (
          <p className="mx-auto max-w-[1440px] px-5 md:px-10 mt-10 text-body-lg text-on-surface-variant">
            No featured listings yet. New homes will show up here.
          </p>
        ) : (
          <div
            ref={trackRef}
            className="track mt-10 flex gap-6 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-2"
          >
            {isLoading
              ? [0, 1, 2, 3].map((key) => (
                  <div key={key} className="flex-shrink-0 w-[82vw] sm:w-[24rem]">
                    <PropertyCardSkeleton />
                  </div>
                ))
              : featured.map((property, index) => (
                  <div key={property.id} data-card className="snap-start flex-shrink-0 w-[82vw] sm:w-[24rem]">
                    <PropertyCard
                      property={property}
                      agent={agentById.get(property.agentId)}
                      onSelect={onSelectProperty}
                      onToggleInterest={onToggleInterest}
                      index={index}
                    />
                  </div>
                ))}
          </div>
        )}
      </section>

      <BudgetExplorer properties={properties} onSelectProperty={onSelectProperty} onSearch={onSearch} />

      <Steps />

      {/* Cities: the hovered panel widens */}
      <section className="mx-auto max-w-[1440px] px-5 md:px-10" aria-labelledby="cities-heading">
        <h2 id="cities-heading" className="text-display-sm md:text-display-md text-on-surface">
          Pick your city
        </h2>
        <ScrollReveal className="mt-10 flex flex-col md:flex-row gap-5 md:h-[27rem]">
          {cityStats.map((city) => (
            <button
              key={city.name}
              type="button"
              onClick={() => onSearch(city.name, 'All', null)}
              className="group relative h-80 md:h-auto md:basis-0 md:grow overflow-hidden rounded-[2rem] text-left transition-[flex-grow] duration-700 ease-out-soft md:hover:grow-[1.45] md:focus-visible:grow-[1.45] cursor-pointer"
            >
              <CityArt
                city={city.name}
                className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out-soft group-hover:scale-105"
              />
              <span
                className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8 pt-6 ${
                  city.name === 'Lahore' ? 'bg-[#7d2616]' : 'bg-[#07545d]'
                }`}
              >
                <span>
                  <span className="block font-display text-headline-lg font-semibold text-white">{city.name}</span>
                  <span className="block text-body-md text-white/90">
                    {city.count > 0
                      ? `${city.count} listings${city.upTo ? `, up to ${city.upTo}` : ''}`
                      : city.blurb}
                  </span>
                </span>
                <ArrowRight
                  className="w-7 h-7 mb-1 text-white flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </ScrollReveal>
      </section>

      {/* List a property */}
      <section className="relative mt-20 md:mt-28 overflow-hidden bg-[#0b6c77]">
        <div className="jali absolute inset-0 text-white/10" aria-hidden="true" />
        <ScrollReveal className="relative mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-28 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <h2 className="text-display-sm md:text-display-lg text-white max-w-2xl">Have a property to sell?</h2>
            <p className="mt-5 text-body-lg text-white max-w-lg">
              Create an account, add your listing, and follow every inquiry from your dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('Login')}
              className="cta inline-flex items-center gap-2.5 rounded-2xl bg-white px-7 py-4 text-base font-semibold text-[#07545d] active:scale-[0.98] cursor-pointer"
            >
              List your property
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('Agents')}
              className="rounded-2xl border border-white/60 px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10 active:scale-[0.98] cursor-pointer"
            >
              Talk to an advisor
            </button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
