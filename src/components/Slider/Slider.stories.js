import React from "react";
import { Slider } from "./Slider";

export default {
    title: "Inputs/Slider",
    component: Slider,
    argTypes: {
        value: { control: { type: "range", min: 0, max: 100, step: 1 } },
        color: {
            control: { type: "select" },
            options: ["default", "teal"],
        },
        min: { control: "number" },
        max: { control: "number" },
    },
};

/* Default story — thumb on the left, no colored fill */
export const Default = {
    args: {
        value: 0,
        color: "default",
        min: 0,
        max: 100,
    },
};

/* Teal story — thumb on the right, full teal fill */
export const Teal = {
    args: {
        value: 100,
        color: "teal",
        min: 0,
        max: 100,
    },
};

// /* Both variants shown together inside the purple dashed box */
// export const BothVariants = {
//     render: () =>
//         React.createElement(
//             "div",
//             {
//                 style: {
//                     border: "2px dashed #a855f7",
//                     borderRadius: "12px",
//                     padding: "16px 24px",
//                     display: "flex",
//                     flexDirection: "column",
//                     gap: "8px",
//                     background: "#ffffff",
//                     maxWidth: "700px",
//                 },
//             },
//             React.createElement(Slider, { value: 0, color: "default", min: 0, max: 100 }),
//             React.createElement(Slider, { value: 100, color: "teal", min: 0, max: 100 })
//         ),
// };