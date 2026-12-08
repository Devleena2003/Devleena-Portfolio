// src/components/sections/Achievements.tsx

import { useState } from 'react';
import { motion } from 'framer-motion';
import Section from '../layout/Section';
import { cn } from '../../lib/utils';
import { achievementsData, type Achievement } from '../../data/achievements';

const filters = ['All', 'Program', 'Academic', 'Hackathon', 'Leadership'];

// Research gets a wide, paper-like presentation; everything else is a compact entry
const AchievementEntry = ({ ach }: { ach: Achievement }) => {
    const isPaper = ach.category === 'Academic';

    return (
        <motion.li
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className={cn(
                'group flex flex-col',
                isPaper
                    ? 'night rounded-md bg-bg p-6 text-fg md:col-span-2 md:p-10 lg:col-span-3'
                    : 'border-t-2 border-fg pt-5'
            )}
        >
            <div className="flex items-center justify-between gap-4">
                <span
                    className="flex size-11 items-center justify-center rounded-md bg-lime text-xl text-ink transition-transform group-hover:-rotate-6"
                    aria-hidden
                >
                    {ach.icon}
                </span>
                <span className="eyebrow text-right">{ach.date}</span>
            </div>

            <h3
                className={cn(
                    'mt-5 leading-tight font-bold tracking-tight',
                    isPaper ? 'max-w-3xl text-3xl md:text-4xl' : 'text-xl'
                )}
            >
                {ach.title}
            </h3>
            <p className="mt-1.5 font-semibold text-brand">{ach.issuer}</p>

            {ach.value && <p className="mt-3 text-2xl font-bold">{ach.value}</p>}

            <p className={cn('mt-3 text-soft', isPaper && 'max-w-3xl text-lg')}>{ach.description}</p>

            <div className="mt-auto pt-5">
                {ach.highlights && ach.highlights.length > 0 && (
                    <>
                        <h4 className="eyebrow mb-2">KEY HIGHLIGHTS:</h4>
                        <ul className="flex flex-wrap gap-1.5">
                            {ach.highlights.map(highlight => (
                                <li key={highlight} className="tag">
                                    {highlight}
                                </li>
                            ))}
                        </ul>
                    </>
                )}
                <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-subtle">
                    <span className="size-2 bg-brand" aria-hidden />
                    {ach.category}
                </p>
            </div>
        </motion.li>
    );
};

const Achievements = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredAchievements = activeFilter === 'All'
        ? achievementsData
        : achievementsData.filter(ach => ach.category === activeFilter);

    return (
        <Section
            id="achievements"
            title="Achievements & Recognition"
            intro="A showcase of academic excellence, leadership, and innovation in technology."
            className="border-t border-line bg-surface"
        >
            {/* Filter Buttons */}
            <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter achievements">
                {filters.map(filter => (
                    <button
                        key={filter}
                        type="button"
                        onClick={() => setActiveFilter(filter)}
                        aria-pressed={activeFilter === filter}
                        className="filter"
                    >
                        {filter}
                    </button>
                ))}
            </div>

            <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {filteredAchievements.map(ach => (
                    <AchievementEntry key={`${activeFilter}-${ach.title}`} ach={ach} />
                ))}
            </ul>
        </Section>
    );
};

export default Achievements;
