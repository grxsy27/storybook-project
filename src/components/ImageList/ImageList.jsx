import React from 'react';
import './ImageList.css';

export const ImageList = ({
    items = [],
    columns = 3,
    gap = 24,
    variant = 'standard', // 'standard' or 'woven'
    imageVariant = 'filled', // 'filled' or 'outlined' (matches Card)
    theme = 'dark' // 'dark' or 'light'
}) => {
    // Determine the max columns and gap for the CSS grid
    const style = {
        '--image-list-cols': columns,
        '--image-list-gap': `${gap}px`
    };

    // Fallback if no items provided
    const displayItems = items.length > 0 ? items : getDefaultItems();

    return (
        <div className={`image-list image-list--${variant} image-list--theme-${theme}`} style={style}>
            {displayItems.map((item, index) => (
                <div key={index} className={`image-list__item card-image--${imageVariant}`}>
                    <img 
                        src={item.image} 
                        alt={item.title || `Cat ${index}`} 
                        className="image-list__image" 
                    />
                    {item.title && (
                        <div className="image-list__overlay">
                            <span className="image-list__title">{item.title}</span>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

// Default items explicitly populated with beautiful cat pictures
function getDefaultItems() {
    return [
        {
            title: "Playful Kitten",
            image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600&h=600"
        },
        {
            title: "Sleepy Orange",
            image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&q=80&w=600&h=600"
        },
        {
            title: "Curious Explorer",
            image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=600&h=600"
        },
        {
            title: "Window Watcher",
            image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&q=80&w=600&h=600"
        },
        {
            title: "Majestic Fluff",
            image: "https://images.unsplash.com/photo-1529778458776-414ce0bf51fc?auto=format&fit=crop&q=80&w=600&h=600"
        },
        {
            title: "Hidden Hunter",
            image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&q=80&w=600&h=600"
        }
    ];
}
