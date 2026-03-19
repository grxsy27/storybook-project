import { PageNumber } from "./PageNumber";

export default {
    title: "Navigation/PageNumber",
    component: PageNumber,
    argTypes: {
        currentPage: { control: { type: "number", min: 1 } },
        totalPages: { control: { type: "number", min: 1 } },
    },
};

export const FirstPage = {
    args: {
        currentPage: 1,
        totalPages: 3,
    },
};

export const SecondPage = {
    args: {
        currentPage: 2,
        totalPages: 3,
    },
};

export const ThirdPage = {
    args: {
        currentPage: 3,
        totalPages: 3,
    },
};

export const ManyPages = {
    args: {
        currentPage: 3,
        totalPages: 7,
    },
};