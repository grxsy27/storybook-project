import React from 'react';
import './Masonry.css';

export const Masonry = ({
    items = [],
    columns = 3,
    gap = 24,
    variant = 'filled',
    theme = 'dark' // 'dark' or 'light'
}) => {
    // Determine the max columns for inline style (helps with responsive fallback)
    const style = {
        '--masonry-cols': columns,
        '--masonry-gap': `${gap}px`
    };

    // Fallback if no items provided
    const displayItems = items.length > 0 ? items : getDefaultItems();

    return (
        <div className={`masonry masonry--theme-${theme}`} style={style}>
            {displayItems.map((item, index) => (
                <div key={index} className="masonry__item">
                    {/* Render Image or placeholder if an image exists */}
                    {item.image && (
                        <div className={`masonry__image-wrapper card-image--${variant}`}>
                            <img src={item.image} alt={item.title || `Item ${index}`} className="masonry__image" />
                        </div>
                    )}
                    
                    {/* Render Content exactly like Card body */}
                    {(item.title || item.subtitle || item.description) && (
                        <div className="masonry__content">
                            {item.title && <h2 className="masonry__title">{item.title}</h2>}
                            {item.subtitle && <p className="masonry__subtitle">{item.subtitle}</p>}
                            {item.description && <p className="masonry__description">{item.description}</p>}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

// Default items representing cats of varying description lengths to demonstrate masonry stagger
function getDefaultItems() {
    return [
        {
            title: "Playful Kitten",
            subtitle: "Category: Pets",
            description: "A small kitten playfully attacking a ball of yarn on the floor.",
            image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600&h=800"
        },
        {
            title: "Sleepy Cat",
            subtitle: "Category: Relax",
            description: "Orange tabby cat taking a very long afternoon nap.",
        },
        {
            title: "Outdoor Hunter",
            subtitle: "Category: Nature",
            image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&q=80&w=600&h=400"
        },
        {
            title: "Cozy Vibes",
            subtitle: "Category: Indoors",
            description: "Fluffy cat snuggled up.",
            image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=600&h=700"
        },
        {
            title: "Curious Eyes",
            subtitle: "Category: Portrait",
            description: "Close-up of a cat looking right into the camera, wondering what you are doing.",
        },
        {
            image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&q=80&w=600&h=900"
        },
        {
            title: "Window Watcher",
            subtitle: "Category: Activities",
            description: "Cat carefully watching birds fly by the window.",
        }
    ];
}
