import React from 'react';
import './GridLegacy.css';

export const GridLegacy = ({
    items = [],
    columns = 3,
    gap = 24,
    variant = 'filled',
    theme = 'dark'
}) => {

    const style = {
        '--grid-cols': columns,
        '--grid-gap': `${gap}px`
    };

    const displayItems = items.length > 0 ? items : getDefaultItems();

    return (
        <div className={`grid-legacy grid-legacy--theme-${theme}`} style={style}>
            {displayItems.map((item, index) => (
                <div key={index} className="grid-legacy__item">
                    {}
                    <div className={`grid-legacy__image-wrapper card-image--${variant}`}>
                        {item.image ? (
                            <img src={item.image} alt={item.title || `Item ${index}`} className="grid-legacy__image" />
                        ) : (
                            <span style={{ display: 'none' }}>Image placeholder</span>
                        )}
                    </div>

                    {}
                    <div className="grid-legacy__content">
                        {item.title && <h2 className="grid-legacy__title">{item.title}</h2>}
                        {item.subtitle && <p className="grid-legacy__subtitle">{item.subtitle}</p>}
                        {item.description && <p className="grid-legacy__description">{item.description}</p>}
                    </div>
                </div>
            ))}
        </div>
    );
};

function getDefaultItems() {
    return [
        {
            title: "Playful Kitten",
            subtitle: "Category: Pets",
            description: "A small kitten playing with a ball of yarn.",
            image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600&h=400"
        },
        {
            title: "Sleepy Cat",
            subtitle: "Category: Relax",
            description: "Orange tabby cat taking a nap in the afternoon sun.",
        },
        {
            title: "Outdoor Hunter",
            subtitle: "Category: Nature",
            description: "Cat exploring the backyard garden.",
            image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&q=80&w=600&h=400"
        },
        {
            title: "Cozy Vibes",
            subtitle: "Category: Indoors",
            description: "Fluffy cat snuggled up on a warm blanket.",
            image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=600&h=400"
        },
        {
            title: "Curious Eyes",
            subtitle: "Category: Portrait",
            description: "Close-up of a cat looking right into the camera.",
        },
        {
            title: "Window Watcher",
            subtitle: "Category: Activities",
            description: "Cat carefully watching birds fly by the window.",
            image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&q=80&w=600&h=400"
        }
    ];
}
