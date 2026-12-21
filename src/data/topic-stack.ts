// Home page diagram. Each docs/<folder> must appear here exactly once.
// Top of the list = top of the stack. Bottom = closest to the hardware.
// The build fails if a docs folder is missing here, or listed but missing on disk.
export const TOPIC_STACK: { layer: string; topics: string[] }[] = [
    { layer: 'architecture', topics: ['system-design', 'event-driven'] },
    { layer: 'security', topics: ['security'] },
    { layer: 'AI', topics: ['ai'] },
    { layer: 'web', topics: ['browsers', 'react', 'css', 'bundlers', 'html'] },
    { layer: 'languages', topics: ['java', 'javascript', 'go', 'typescript'] },
    { layer: 'data', topics: ['databases', 'data-model', 'blockchain'] },
    { layer: 'devops', topics: ['containers', 'kubernetes', 'git'] },
    { layer: 'OS', topics: ['os', 'linux'] },
    { layer: 'hardware', topics: ['computers', 'network', 'storage'] },
    { layer: 'foundations', topics: ['mathematics', 'algorithms', 'data-structures', 'physics'] },
];
