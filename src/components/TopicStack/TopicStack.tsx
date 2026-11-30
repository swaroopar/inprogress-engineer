import Link from '@docusaurus/Link';
import React from 'react';
import { TOPIC_STACK } from '../../data/topic-stack';
import type { TopicInfo } from '../../../plugins/home-page-plugin';

export function TopicStack({ topics }: { topics: Record<string, TopicInfo> }): React.JSX.Element {
    return (
        <div className='topic-stack'>
            {TOPIC_STACK.map(({ layer, topics: names }, i) => (
                <div key={layer} className='topic-stack__bar' style={{ '--depth': i } as React.CSSProperties}>
                    <span className='topic-stack__name'>{layer}</span>
                    <div className='topic-stack__topics'>
                        {names.map((name) => (
                            <Link key={name} className='topic-stack__topic' to={`/docs/topics/${name}`}>
                                {topics[name]?.isNew && <b className='topic-stack__new' title='New this month' />}
                                {name}
                                <em>{topics[name]?.count ?? 0}</em>
                            </Link>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
