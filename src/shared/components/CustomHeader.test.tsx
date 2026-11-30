import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CustomHeader } from "./CustomHeader";

describe('CustomHeader', () => {

    const defaultTitle = "Some title";

    test('should render the title correctly', () => {
        // ! 1. Arrange


        // ! 2. Act
        render(<CustomHeader title={defaultTitle} />);
        screen.debug();

        // ! 3. Assert
        expect(screen.getByText(defaultTitle)).toBeDefined();

    });

    test('should render the description when provided', () => {
        // ! 1. Arrange

        const defaultDescription = "Some description";

        // ! 2. Act
        render(<CustomHeader title={defaultTitle} description={defaultDescription} />);
        screen.debug();

        // ! 3. Assert
        expect(screen.getByText(defaultTitle)).toBeDefined();
        expect(screen.getByText(defaultTitle)).not.toBeNull();
        expect(screen.getByRole('paragraph')).toBeDefined();
        expect(screen.getByRole('paragraph').innerHTML).toBe(defaultDescription);
    });

    test('should not render the description when not provided', () => {

        // ! 2. Act
        const { container } = render(<CustomHeader title={defaultTitle} />);
        const divElement = container.querySelector('.content-center');
        screen.debug();

        // ! 3. Assert
        const h1 = divElement?.querySelector('h1');
        expect(h1?.innerHTML).toBe(defaultTitle);

        const pNull = divElement?.querySelector('p');
        expect(pNull).toBeNull

    });
});