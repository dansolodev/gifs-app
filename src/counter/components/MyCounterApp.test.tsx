import { describe, expect, test } from "vitest";
import { MyCounterApp } from "./MyCounterApp";
import { fireEvent, render, screen } from "@testing-library/react";

describe('MyCounterApp', () => {
    test('should render the component', () => {
        render(<MyCounterApp />)
        screen.debug();

        expect(screen.getByRole('heading', { level: 1 }).innerHTML).toContain(`Counter: 2`);
        expect(screen.getByRole('button', { name: '+1' })).toBeDefined();
        expect(screen.getByRole('button', { name: '-1' })).toBeDefined();
        expect(screen.getByRole('button', { name: 'Reset' })).toBeDefined();
    });

    test('should increment the counter', () => {
        render(<MyCounterApp />)
        screen.debug();

        const labelH1 = screen.getByRole('heading', { level: 1 });
        const btnAdd = screen.getByRole('button', { name: '+1' });

        fireEvent.click(btnAdd);

        expect(labelH1.innerHTML).toContain('Counter: 3');
    });

    test('should decrease the counter', () => {
        render(<MyCounterApp />)
        screen.debug();

        const labelH1 = screen.getByRole('heading', { level: 1 });
        const btnDec = screen.getByRole('button', { name: '-1' });

        fireEvent.click(btnDec);

        expect(labelH1.innerHTML).toContain('Counter: 1');
    });


});