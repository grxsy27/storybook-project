import React from "react";
import "./Menu.css";

export const Menu = ({
    options = [
        { label: "Option data" },
        { label: "Option data" },
        { label: "Option data" },
        { label: "Option data" },
        { label: "Option data" },
        { label: "Option data" },
        { label: "Option data" },
        { label: "Option data" },
    ],
}) => {
    return (
        <div className="menu-panel">
            <ul className="menu-list">
                {options.map((option, index) => (
                    <li key={index} className="menu-item">
                        {option.label}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Menu;