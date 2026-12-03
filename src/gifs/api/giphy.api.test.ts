import { describe, expect, test } from "vitest";
import { giphyApi } from "./giphy.api";

describe('giphyApi', () => {
    test('should be setup correctly', () => {

        const params = giphyApi.defaults.params;

        expect(giphyApi.defaults.baseURL).toBe(import.meta.env.VITE_GIPHY_BASE_URL);

        expect(params).toStrictEqual({
            lang: 'es',
            api_key: import.meta.env.VITE_GIPHY_API_KEY
        });

    });
});