import React from 'react';
import { createRoot } from 'react-dom/client';
import { HomePage, ContentPage, ResearchLibraryPage, type ResearchTopic } from './sudep-site';
import './globals.css';

const parts = location.pathname.split('/').filter(Boolean);
const locale = parts[0] === 'en' ? 'en' : 'zh';
if (locale === 'en') parts.shift();
const pages = ['news', 'about', 'research', 'work', 'organizations', 'pi'] as const;
const topics: ResearchTopic[] = ['risk', 'mechanism', 'monitoring', 'prevention'];
const page = pages.find((p) => p === parts[0]);
const topic = topics.find((t) => t === parts[1]);
const content = page === 'research' && topic ? <ResearchLibraryPage locale={locale} topic={topic} /> : page ? <ContentPage locale={locale} slug={page} /> : <HomePage locale={locale} />;
document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN';
createRoot(document.getElementById('root')!).render(content);
