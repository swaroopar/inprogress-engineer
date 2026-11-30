import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import type { LoadedContent } from '@docusaurus/plugin-content-docs';
import { TOPIC_STACK } from '../src/data/topic-stack';

type RecentDoc = {
    title: string;
    permalink: string;
    category: string;
    date: number;
};

export type TopicInfo = {
    count: number;
    isNew: boolean;
};

export type HomePageData = {
    recent: RecentDoc[];
    topics: Record<string, TopicInfo>;
};

const MAX_RECENT = 5;
const NEW_FOR_MS = 30 * 24 * 60 * 60 * 1000;

// Maps each doc file to the time (ms) it was first added to git.
function readAddedDates(): Map<string, number> {
    const dates = new Map<string, number>();
    try {
        const log = execFileSync('git', ['log', '--diff-filter=A', '--format=%ct', '--name-only', '--', 'docs'], {
            encoding: 'utf8',
        });
        let time = 0;
        for (const line of log.split('\n')) {
            if (/^\d+$/.test(line)) {
                time = Number(line) * 1000;
            } else if (line) {
                // git log is newest first, so the last entry seen is the first add.
                dates.set(line, time);
            }
        }
    } catch {
        // No git history available. Fall back to last update dates.
    }
    return dates;
}

// Fails the build when docs folders and the home page stack don't match.
function checkTopicStack(siteDir: string): void {
    const folders = readdirSync(path.join(siteDir, 'docs'), { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name);
    const listed = TOPIC_STACK.flatMap((layer) => layer.topics);

    const missing = folders.filter((folder) => !listed.includes(folder));
    const unknown = listed.filter((topic) => !folders.includes(topic));
    const duplicates = listed.filter((topic, i) => listed.indexOf(topic) !== i);

    const problems = [
        ...missing.map((t) => `docs/${t} is not in the stack. Add it to a layer.`),
        ...unknown.map((t) => `"${t}" is in the stack but docs/${t} doesn't exist.`),
        ...duplicates.map((t) => `"${t}" is in the stack more than once.`),
    ];
    if (problems.length > 0) {
        throw new Error(`Home page topic stack is out of date (src/data/topic-stack.ts):\n- ${problems.join('\n- ')}`);
    }
}

export function homePagePlugin(context: { siteDir: string }) {
    return {
        name: 'home-page-plugin',
        allContentLoaded({
            allContent,
            actions,
        }: {
            allContent: Record<string, Record<string, unknown> | undefined>;
            actions: { setGlobalData: (data: HomePageData) => void };
        }) {
            checkTopicStack(context.siteDir);

            const content = allContent['docusaurus-plugin-content-docs']?.default as LoadedContent | undefined;
            const addedDates = readAddedDates();
            const docs = (content?.loadedVersions[0]?.docs ?? [])
                .filter((doc) => doc.id.includes('/'))
                .map((doc) => ({
                    title: doc.title,
                    permalink: doc.permalink,
                    category: doc.id.split('/')[0],
                    date: addedDates.get(doc.source.replace('@site/', '')) ?? doc.lastUpdatedAt ?? 0,
                }))
                .sort((a, b) => b.date - a.date);

            const now = Date.now();
            const topics: Record<string, TopicInfo> = {};
            for (const doc of docs) {
                const topic = (topics[doc.category] ??= { count: 0, isNew: false });
                topic.count += 1;
                topic.isNew ||= now - doc.date < NEW_FOR_MS;
            }

            actions.setGlobalData({ recent: docs.slice(0, MAX_RECENT), topics });
        },
    };
}
