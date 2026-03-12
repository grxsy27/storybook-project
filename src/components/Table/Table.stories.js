import { Table } from "./Table";

export default {
    title: "Data Display/Table",
    component: Table,
    tags: ["autodocs"],
    argTypes: {
        data: {
            label: "Table Data",
            description: "The data to display in the table",
            control: 'object',
            type: { name: 'array', required: true },
            defaultValue: []
        },
    },
};

export const Default = {
    args: {
        data: [
            {
                id: 1,
                name: "John Doe",
                age: 30,
                email: ["EMAIL_ADDRESS"],
                role: "Admin",
                status: "Active",
            },
            {
                id: 2,
                name: "Jane Doe",
                age: 24,
                email : ["EMAIL_ADDRESS"],
                role: "User",
                status: "Inactive",
            },
            {
                id: 3,
                name: "Bob Smith",
                age: 80,
                email: ["EMAIL_ADDRESS"],
                role: "User",
                status: "Active",
            },
            {
                id: 4,
                name: "Allison Smith",
                age: 45,
                email: ["EMAIL_ADDRESS"],
                role: "User",
                status: "Active",
            },
            {
                id: 5,
                name: "Samantha Vergara",
                age: 26,
                email: ["EMAIL_ADDRESS"],
                role: "User",
                status: "Active",
            },
            {
                id: 6,
                name: "Yanna Jose",
                age: 20,
                email: ["EMAIL_ADDRESS"],
                role: "User",
                status: "Inactive",
            },
        ],
    },
};

export const Empty = {
    args: {
        data: [],
    },
};

