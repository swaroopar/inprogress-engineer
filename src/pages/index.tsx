import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import React from 'react';
import Image from '@theme/IdealImage';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import { Biography } from '../components/biography/Biography';
import avatar from '../../static/img/cropped_image.png';
import { TopicStack } from '../components/TopicStack/TopicStack';
import type { HomePageData } from '../../plugins/home-page-plugin';

function formatDate(date: number): string {
    return date ? new Date(date).toISOString().slice(0, 10) : '';
}

function Hello() {
    return (
        <header className='home-hello'>
            <div className='home-hello__avatar'>
                <Image img={avatar as string} alt='Swaroop Raghupathy' />
            </div>
            <div>
                <h1 className='home-hello__title'>Hi, I'm Swaroop. Software engineer.</h1>
                <p className='home-hello__sub'>What I learnt, written down so I don't forget.</p>
            </div>
        </header>
    );
}

function Stack({ topics }: Pick<HomePageData, 'topics'>) {
    const total = Object.values(topics).reduce((sum, topic) => sum + topic.count, 0);
    return (
        <section className='home-section'>
            <h2 className='home-section__label'>
                The stack <span>{total} notes</span>
            </h2>
            <TopicStack topics={topics} />
            <p className='topic-stack__legend'>
                Bottom is closest to the hardware. <b className='topic-stack__new' /> new this month.
            </p>
        </section>
    );
}

function RecentNotes({ recent }: Pick<HomePageData, 'recent'>) {
    return (
        <section className='home-section'>
            <h2 className='home-section__label'>Recent notes</h2>
            <ul className='til-log'>
                {recent.map((doc) => (
                    <li key={doc.permalink}>
                        <time>{formatDate(doc.date)}</time>
                        <Link to={doc.permalink}>{doc.title}</Link>
                        <span>{doc.category}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function Home(): React.JSX.Element {
    const { siteConfig } = useDocusaurusContext();
    const { recent, topics } = usePluginData('home-page-plugin') as HomePageData;
    return (
        <Layout description={siteConfig.tagline}>
            <main className='container home'>
                <Hello />
                <Stack topics={topics} />
                <RecentNotes recent={recent} />
                <Biography />
            </main>
        </Layout>
    );
}
