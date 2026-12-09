import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { SearchBar } from "./SearchBar";

describe('SearchBar', () => {
    test('should render SearchBar correctly', () => {
        const { container } = render(<SearchBar textButton="Buscar" onQuery={() => { }} />)
        expect(container).toMatchSnapshot();
        expect(screen.getByRole('textbox')).toBeDefined();
        expect(screen.getByRole('button')).toBeDefined();
    });

    test('should call onQuery with the correct valur after 700ms', async () => {
        const mockQueryValue = 'test';
        const mockOnQuery = vi.fn();
        render(<SearchBar textButton="Buscar" onQuery={mockOnQuery} />);

        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: mockQueryValue } });

        //await new Promise((resolve) => setTimeout(resolve, 701));
        await waitFor(() => {
            expect(mockOnQuery).toHaveBeenCalled();
            expect(mockOnQuery).toHaveBeenCalledWith(mockQueryValue);

        });
    });

    test('should call only once with the last value (debounce)', async () => {
        const mockOnQuery = vi.fn();
        render(<SearchBar textButton="Buscar" onQuery={mockOnQuery} />);

        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 't' } });
        fireEvent.change(input, { target: { value: 'te' } });

        await waitFor(() => {
            expect(mockOnQuery).toHaveBeenCalledTimes(1);
            expect(mockOnQuery).toHaveBeenCalledWith('te');

        });
    });

    test('should call onQuery when button is pressed with an input value', () => {
        const mockQueryValue = 'test';
        const mockOnQuery = vi.fn();
        render(<SearchBar textButton="Buscar" onQuery={mockOnQuery} />);

        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: mockQueryValue } });

        const button = screen.getByRole('button')
        fireEvent.click(button);

        expect(mockOnQuery).toHaveBeenCalledTimes(1);
        expect(mockOnQuery).toHaveBeenCalledWith(mockQueryValue);

    });

    test('should the input has the correct placeholder value', () => {
        const mockPlaceholder = "Buscar gif"
        render(<SearchBar textButton="Buscar" placeholder={mockPlaceholder} onQuery={() => { }} />);
        expect(screen.getByPlaceholderText(mockPlaceholder)).toBeDefined()
    });
});