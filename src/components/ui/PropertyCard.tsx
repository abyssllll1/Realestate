import { MouseEvent } from 'react';
import { Bath, Bed, Heart, Maximize } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Agent, Property } from '../../types';
import { formatNumber, formatPKR, formatPricePerSqft } from '../../lib/format';
import { markSharedCover } from '../../lib/viewTransition';
import SafeImage from './SafeImage';

interface PropertyCardProps {
  property: Property;
  agent?: Agent;
  onSelect: (propertyId: string) => void;
  onToggleInterest?: (propertyId: string) => void;
  /** 'grid' is the default card; 'list' is the wide row used by the list view. */
  layout?: 'grid' | 'list';
  index?: number;
}

export default function PropertyCard({
  property,
  agent,
  onSelect,
  onToggleInterest,
  layout = 'grid',
  index = 0,
}: PropertyCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const price = formatPKR(property.priceRaw, property.priceFormatted);
  const perSqft = formatPricePerSqft(property.priceRaw, property.sqft);
  const isList = layout === 'list';
  const isSaved = !!property.hasUserShowedInterest;

  const stats = [
    property.bedrooms > 0 && { icon: Bed, label: `${property.bedrooms} bed` },
    property.bathrooms > 0 && { icon: Bath, label: `${property.bathrooms} bath` },
    { icon: Maximize, label: `${formatNumber(property.sqft)} sqft` },
  ].filter(Boolean) as Array<{ icon: typeof Bed; label: string }>;

  const open = (event: MouseEvent<HTMLElement>) => {
    markSharedCover(event.currentTarget.closest('article')?.querySelector<HTMLElement>('[data-cover]'));
    onSelect(property.id);
  };

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: Math.min(index % 3, 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex ${isList ? 'flex-col sm:flex-row sm:items-center sm:gap-7' : 'flex-col'}`}
    >
      <div
        data-cover
        className={`relative overflow-hidden rounded-3xl ${isList ? 'sm:w-80 sm:flex-shrink-0' : ''}`}
      >
        <SafeImage
          src={property.image}
          alt={property.title}
          fallbackLabel={property.title}
          wrapperClassName="aspect-[4/3] w-full transition-transform duration-700 ease-out-soft group-hover:scale-[1.06]"
          className="w-full h-full object-cover"
        />
        {property.isPremium && (
          <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-cobalt-deep">
            Premium
          </span>
        )}
      </div>

      <div className={`flex flex-col gap-3 ${isList ? 'pt-5 sm:pt-0 sm:flex-grow' : 'pt-5'}`}>
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-display text-headline-sm text-on-surface">{price}</p>
          {perSqft && <p className="text-[13px] text-on-surface-muted whitespace-nowrap">{perSqft}</p>}
        </div>

        <div>
          <h3 className="text-title-md font-semibold text-on-surface">
            {/* The stretched button makes the whole card one target. */}
            <button
              type="button"
              onClick={open}
              className="line-clamp-1 text-left cursor-pointer transition-colors group-hover:text-primary after:absolute after:inset-0 after:rounded-3xl"
            >
              {property.title}
            </button>
          </h3>
          <p className="mt-0.5 truncate text-body-sm text-on-surface-variant">{property.address}</p>
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-body-sm text-on-surface-variant">
          {stats.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-1.5">
              <Icon className="w-4 h-4 text-tertiary" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>

        <p className="text-[13px] text-on-surface-muted">
          {agent ? `Listed by ${agent.name}` : `${property.type} in ${property.city}`}
          {property.interestedUsersCount > 0 && `, ${property.interestedUsersCount} interested`}
        </p>
      </div>

      {onToggleInterest && (
        <button
          type="button"
          onClick={() => onToggleInterest(property.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove interest in ${property.title}` : `Save ${property.title} to your shortlist`}
          className={`absolute top-3 z-10 grid place-items-center w-11 h-11 rounded-full bg-white shadow-md transition-transform hover:scale-105 active:scale-90 cursor-pointer ${
            isList ? 'right-3 sm:right-auto sm:left-[16.5rem]' : 'right-3'
          } ${isSaved ? 'text-brick' : 'text-cobalt-deep'}`}
        >
          <motion.span
            key={String(isSaved)}
            initial={shouldReduceMotion || !isSaved ? false : { scale: 0.4 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 14 }}
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
          </motion.span>
        </button>
      )}
    </motion.article>
  );
}
