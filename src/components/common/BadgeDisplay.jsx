import React from 'react';
import { FiStar, FiShield, FiMessageSquare } from 'react-icons/fi';

const TOP_RATED_MIN_RATING = 4.8;
const TOP_RATED_MIN_REVIEWS = 3;

/**
 * A student's peer rating and badges. Everything shown comes from real data:
 * `rating` is null until the student has a review, so no score is invented.
 * @param {{ rating?: number | null, reviewCount?: number,
 *   verifiedSkills?: string[], showReputationCard?: boolean }} props
 */
export const BadgeDisplay = ({
  rating = null,
  reviewCount = 0,
  verifiedSkills = [],
  showReputationCard = false,
}) => {
  const hasRating = typeof rating === 'number' && reviewCount > 0;

  const badges = [
    {
      id: 'student-verified',
      label: 'Campus Verified',
      icon: '🎓',
      desc: 'Enrolled university student identity verified',
      color: 'badge-primary',
    },
  ];

  if (hasRating && rating >= TOP_RATED_MIN_RATING && reviewCount >= TOP_RATED_MIN_REVIEWS) {
    badges.push({
      id: 'top-rated',
      label: 'Top Rated Student',
      icon: '🌟',
      desc: `${TOP_RATED_MIN_RATING}+ average from at least ${TOP_RATED_MIN_REVIEWS} peer reviews`,
      color: 'badge-accent',
    });
  }

  verifiedSkills.forEach((skill) => {
    badges.push({
      id: `verified-${skill.toLowerCase()}`,
      label: `${skill} Verified`,
      icon: '🛡️',
      desc: `Passed CampusGig ${skill} MCQ assessment (80%+ score)`,
      color: 'badge-info',
    });
  });

  const reviewSummary = hasRating
    ? `Average from ${reviewCount} peer review${reviewCount === 1 ? '' : 's'}`
    : 'No peer reviews yet. Ratings appear after completed orders are reviewed.';

  return (
    <div className="space-y-4">
      {showReputationCard && (
        <div className="bg-gradient-to-r from-primary/10 via-cyan-50/50 dark:via-cyan-950/20 to-emerald-50/40 p-4 rounded-2xl border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center text-xl font-bold shadow-sm">
              {hasRating ? rating.toFixed(1) : '–'}
            </div>
            <div>
              <div className="font-bold text-sm text-neutral flex items-center gap-1.5">
                <FiShield className="text-primary" /> Peer Rating
              </div>
              <div className="text-xs text-base-content/70">{reviewSummary}</div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            {hasRating && (
              <div className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                <FiStar className="fill-amber-400 text-amber-400" />
                <span>{rating.toFixed(1)} / 5</span>
              </div>
            )}
            <div className="flex items-center gap-1 text-base-content/70 bg-base-100 px-2.5 py-1 rounded-lg border border-base-300">
              <FiMessageSquare />
              <span>
                {reviewCount} review{reviewCount === 1 ? '' : 's'}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {badges.map((b) => (
          <div
            key={b.id}
            className={`badge ${b.color} badge-outline gap-1.5 py-3 px-3 text-xs font-bold rounded-xl shadow-xs transition hover:scale-105 cursor-default`}
            title={b.desc}
          >
            <span>{b.icon}</span>
            <span>{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
