import { MenuIcon } from './MenuIcon';

export default {
    title: 'Icons/MenuIcon',
    component: MenuIcon,
    argTypes: {
        type: {
            control: 'select',
            options: ['burger', 'aligned', 'vertical', 'horizontal'],
        },
        color: { control: 'color' },
    },
};

export var Burger = { args: { type: 'burger' } };
export var Aligned = { args: { type: 'aligned' } };
export var Vertical = { args: { type: 'vertical' } };
export var Horizontal = { args: { type: 'horizontal' } };