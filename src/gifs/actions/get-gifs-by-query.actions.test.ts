import { beforeEach, describe, expect, test, vi } from 'vitest';
import AxiosMockAdapter from 'axios-mock-adapter';
import { getGifsByQuery } from './get-gifs-by-query.actions';

import { giphySearchResponseMock } from './../../../tests/mocks/giphy.response.data';
import { giphyApi } from '../api/giphy.api';
import { mockGifs } from '../../mock-data/gifs.mock';


describe('getGifsByQuery', () => {

    let axiosMock = new AxiosMockAdapter(giphyApi);

    beforeEach(() => {
        //axiosMock.reset();
        axiosMock = new AxiosMockAdapter(giphyApi);
    });

    /*test('should return a list of gifs', async () => {
        const gifs = await getGifsByQuery('Hollowknight');
        const [gif1] = gifs;

        expect(gifs.length).toBe(10);

        expect(gif1).toEqual({
            id: expect.any(String),
            height: expect.any(Number),
            width: expect.any(Number),
            title: expect.any(String),
            url: expect.any(String)
        });
    });*/

    test('should return a list of gifs', async () => {
        axiosMock.onGet('/search').reply(200, giphySearchResponseMock);
        const gifs = await getGifsByQuery('Hollowknight');

        expect(gifs.length).toBe(25);

        gifs.forEach((gif) => {
            expect(typeof gif.id).toBe('string');
            expect(typeof gif.title).toBe('string');
            expect(typeof gif.url).toBe('string');
            expect(typeof gif.width).toBe('number');
            expect(typeof gif.height).toBe('number');
        });
    });

    test('should return an empty list of gifs if query is empty', async () => {
        axiosMock.restore();
        const gifs = await getGifsByQuery('');

        expect(gifs.length).toBe(0);
    });

    test('should handle error when the API returns an error', async () => {

        const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => { });

        axiosMock.onGet('/search').reply(400, {
            data: {
                message: 'Bad Request'
            }
        });

        const gifs = await getGifsByQuery('Hollowknight');

        expect(gifs.length).toBe(0);
        expect(consoleErrorSpy).toHaveBeenCalled();
        expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
        expect(consoleErrorSpy).toHaveBeenCalledWith(expect.anything());
    });

});