import React from "react";
import { Accordion } from "./Accordion";

export default {
    title: 'Surface/Accordion',
    component: Accordion,
    tags: ['autodocs'],
    argTypes: {
        title: {
            control: 'text',
            description: 'Heading text shown in the accordion header',
            table: { category: 'Header' },
        },
        contentCount: {
            control: { type: 'number', min: 1, max: 10, step: 1 },
            description: 'How many content items to show — increase to add, decrease to remove',
            table: { category: 'Content' },
        },
        content: {
            control: 'object',
            description: 'Array of content text — expand each item to edit its text individually',
            table: { category: 'Content' },
        },
        defaultOpen: {
            control: 'boolean',
            description: 'Whether the accordion starts in the open state',
            table: { category: 'State' },
        },
        disabled: {
            control: 'boolean',
            description: 'Disables clicking — accordion cannot be opened or closed',
            table: { category: 'State' },
        },
    },
};

/* Merge contentCount + content array:
   - If count > content.length → pad with default text
   - If count < content.length → slice to count
*/
function buildContent(args) {
    var base = Array.isArray(args.content) ? args.content.slice() : ['Accordion content'];
    var count = Math.max(1, args.contentCount || base.length);
    var result = [];
    for (var i = 0; i < count; i++) {
        result.push(base[i] !== undefined ? base[i] : 'Accordion content');
    }
    return result;
}

function renderAccordion(args) {
    return React.createElement(Accordion, {
        title: args.title,
        content: buildContent(args),
        defaultOpen: args.defaultOpen,
        disabled: args.disabled,
    });
}

/* ── Closed by default ── */
export const Closed = {
    render: renderAccordion,
    args: {
        title: 'Accordion title',
        contentCount: 1,
        content: ['Accordion content'],
        defaultOpen: false,
        disabled: false,
    },
};

/* ── Open by default ── */
export const Open = {
    render: renderAccordion,
    args: {
        title: 'Accordion title',
        contentCount: 2,
        content: ['Accordion content', 'Accordion content'],
        defaultOpen: true,
        disabled: false,
    },
};

/* ── Disabled ── */
export const Disabled = {
    render: renderAccordion,
    args: {
        title: 'Accordion title',
        contentCount: 1,
        content: ['Accordion content'],
        defaultOpen: false,
        disabled: true,
    },
};

/* ── Preview — two accordions side by side ── */
export const Preview = {
    render: function () {
        return React.createElement(
            'div',
            {
                style: {
                    border: '2px dashed #a855f7',
                    borderRadius: '12px',
                    padding: '16px 32px',
                    display: 'flex',
                    flexDirection: 'row',
                    gap: '32px',
                    background: '#ffffff',
                    maxWidth: '800px',
                },
            },
            React.createElement(
                'div',
                { style: { flex: 1 } },
                React.createElement(Accordion, {
                    title: 'Accordion title',
                    content: 'Accordion content',
                    defaultOpen: false,
                })
            ),
            React.createElement(
                'div',
                { style: { flex: 1 } },
                React.createElement(Accordion, {
                    title: 'Accordion title',
                    content: ['Accordion content', 'Accordion content'],
                    defaultOpen: true,
                })
            )
        );
    },
};
