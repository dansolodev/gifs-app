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
});