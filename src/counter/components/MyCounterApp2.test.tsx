import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { MyCounterApp } from "./MyCounterApp";

const handleAddMock = vi.fn()
const handledSubstractMock = vi.fn()
const handleResetMock = vi.fn()

vi.mock('../hooks/useCounter', () => ({
    useCounter: () => ({
        counter: 20,
        handledAdd: handleAddMock,
        handledSubstract: handledSubstractMock,
        handleReset: handleResetMock
    }),
}));

describe('MyCounterApp', () => {
    test('should render the component', () => {
        render(<MyCounterApp />);

        screen.debug();

        expect(screen.getByRole('heading', { level: 1 }).innerHTML).toContain(`Counter: 2`);
        expect(screen.getByRole('button', { name: '+1' })).toBeDefined();
        expect(screen.getByRole('button', { name: '-1' })).toBeDefined();
        expect(screen.getByRole('button', { name: 'Reset' })).toBeDefined();
    });

    test('should call handleAdd when button is clicked', () => {
        render(<MyCounterApp />);

        screen.debug();

        const btnAdd = screen.getByRole('button', { name: '+1' });

        fireEvent.click(btnAdd);

        expect(handleAddMock).toHaveBeenCalled()
        expect(handledSubstractMock).not.toHaveBeenCalled();
        expect(handleResetMock).not.toHaveBeenCalled();

    });
});