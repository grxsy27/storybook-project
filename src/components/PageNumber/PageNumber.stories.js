import { PageNumber } from "./PageNumber";

export default {
    title: "Navigation/PageNumber",
    component: PageNumber,
    argTypes: {
        currentPage: { control: { type: "number", min: 1 } },
        totalPages: { control: { type: "number", min: 1 } },
    },
};

/* Page 1 active — matches the reference screenshot */
export const FirstPage = {
    args: {
        currentPage: 1,
        totalPages: 3,
    },
};

/* Page 2 active */
export const SecondPage = {
    args: {
        currentPage: 2,
        totalPages: 3,
    },
};

/* Page 3 active */
export const ThirdPage = {
    args: {
        currentPage: 3,
        totalPages: 3,
    },
};

/* More pages */
export const ManyPages = {
    args: {
        currentPage: 3,
        totalPages: 7,
    },
};