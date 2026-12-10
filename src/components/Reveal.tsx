'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type React from 'react';
import type { ReactNode } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 36 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

type Tag = 'div' | 'section' | 'ul' | 'li' | 'dl' | 'header';

type DataAttrs = { [key: `data-${string}`]: string | undefined };

type RevealProps = {
    children: ReactNode;
    className?: string;
    as?: Tag;
    delay?: number;
    style?: React.CSSProperties;
} & DataAttrs;

/** Fades + lifts its content once when scrolled into view. */
export function Reveal({ children, className, as = 'div', delay = 0, ...rest }: RevealProps) {
    const reduce = useReducedMotion();
    const Comp = motion[as];
    if (reduce) return <Comp className={className} {...rest}>{children}</Comp>;
    return (
        <Comp
            {...rest}
            className={className}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay, ease }}
        >
            {children}
        </Comp>
    );
}

/** Container that staggers its <RevealItem> children into view. */
export function RevealGroup({
    children,
    className,
    as = 'div',
    stagger = 0.12,
    delay: _delay,
    ...rest
}: RevealProps & { stagger?: number }) {
    void _delay;
    const reduce = useReducedMotion();
    const Comp = motion[as];
    return (
        <Comp
            {...rest}
            className={className}
            initial={reduce ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger } } }}
        >
            {children}
        </Comp>
    );
}

export function RevealItem({ children, className, as = 'div', delay: _delay, ...rest }: RevealProps) {
    void _delay;
    const Comp = motion[as];
    return (
        <Comp {...rest} className={className} variants={itemVariants}>
            {children}
        </Comp>
    );
}
