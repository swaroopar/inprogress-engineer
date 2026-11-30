import React from 'react';
import BiographyAd from './biography.mdx';

export function Biography(): React.JSX.Element {
    return (
        <section className='home-section home-about'>
            <h2 className='home-section__label'>About</h2>
            <BiographyAd />
        </section>
    );
}
