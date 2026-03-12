import React, { useState } from "react";
import "./PageNumber.css";

export const PageNumber = ({
    currentPage = 1,
    totalPages = 3,
    onPageChange,
}) => {
    const [activePage, setActivePage] = useState(currentPage);

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    const handleClick = (page) => {
        setActivePage(page);
        if (onPageChange) onPageChange(page);
    };

    return (
        <div className="storybook-page-number">
            {pages.map((page) => (
                <button
                    key={page}
                    className={`storybook-page-number__btn${page === activePage ? " storybook-page-number__btn--active" : ""}`}
                    onClick={() => handleClick(page)}
                    aria-current={page === activePage ? "page" : undefined}
                >
                    {page}
                </button>
            ))}
        </div>
    );
};