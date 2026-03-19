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

export const Default = {
    args: {
        value: 0,
        color: "default",
        min: 0,
        max: 100,
    },
};

export const Teal = {
    args: {
        value: 100,
        color: "teal",
        min: 0,
        max: 100,
    },
};

