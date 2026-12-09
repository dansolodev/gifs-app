import { renderHook } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import { useGifs } from './useGifs';
import { act } from 'react';
import * as gifsActions from '../actions/get-gifs-by-query.actions';

describe('useGifs', () => {

    test('should return default values and methods', () => {
        const { result } = renderHook(() => useGifs());
        expect(result.current.previousTerms.length).toBe(0);
        expect(result.current.giphys.length).toBe(0);
    });

    test('should return a list of gifs', async () => {
        const { result } = renderHook(() => useGifs());
        await act(async () => {
            await result.current.handleSearch('Hollowknight');
        });
        expect(result.current.giphys.length).toBe(10);
        expect(result.current.previousTerms.length).toBe(1);
    });

    test('should return a list of gifs when handleTermClicked is called', async () => {
        const { result } = renderHook(() => useGifs());
        await act(async () => {
            await result.current.handleTermClicked('hollowknight')
        });
        expect(result.current.giphys.length).toBe(10);
    });

    test('should return a list of gifs from cache', async () => {
        const { result } = renderHook(() => useGifs());
        await act(async () => {
            await result.current.handleTermClicked('hollowknight')
        });

        expect(result.current.giphys.length).toBe(10);

        vi.spyOn(gifsActions, 'getGifsByQuery')
            .mockRejectedValue(new Error('This is my custom erro.'))

        await act(async () => {
            await result.current.handleTermClicked('hollowknight')
        });

        expect(result.current.giphys.length).toBe(10);

    });

    test('should return no more than 8 previous terms', async () => {
        const { result } = renderHook(() => useGifs());

        vi.spyOn(gifsActions, 'getGifsByQuery').mockResolvedValue([]);

        await act(async () => {
            await result.current.handleSearch('hollowknight1')
            await result.current.handleSearch('hollowknight2')
            await result.current.handleSearch('hollowknight3')
            await result.current.handleSearch('hollowknight4')
            await result.current.handleSearch('hollowknight5')
            await result.current.handleSearch('hollowknight6')
            await result.current.handleSearch('hollowknight7')
            await result.current.handleSearch('hollowknight8')
            await result.current.handleSearch('hollowknight9')
        });
        expect(result.current.previousTerms.length).toBe(8);
        expect(result.current.previousTerms).toStrictEqual([
            "hollowknight9",
            "hollowknight8",
            "hollowknight7",
            "hollowknight6",
            "hollowknight5",
            "hollowknight4",
            "hollowknight3",
            "hollowknight2",

        ]);
    });

});