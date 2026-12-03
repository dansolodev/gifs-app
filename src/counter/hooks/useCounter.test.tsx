import { renderHook, act } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { useCounter } from "./useCounter";

describe("useCounter", () => {
    test("should initialize with default value of 0", () => {
        const { result } = renderHook(() => useCounter());
        expect(result.current.counter).toBe(0);
    });

    test("should initialize with default value of 20", () => {
        const initialValue = 20;
        const { result } = renderHook(() => useCounter(initialValue));
        expect(result.current.counter).toBe(initialValue);
    });

    test("should increment counter when handleAdd is called", () => {

        const { result } = renderHook(() => useCounter());

        act(() => { result.current.handledAdd() });

        expect(result.current.counter).toBe(1);
    });

    test("should decrement counter to -1 when handledSubstract is called with default initialValue", () => {

        const { result } = renderHook(() => useCounter());

        act(() => { result.current.handledSubstract() });

        expect(result.current.counter).toBe(-1);
    });

    test("should decrement counter when handledSubstract is called with default initialValue as 10", () => {

        const initValue = 10;
        const { result } = renderHook(() => useCounter(initValue));

        act(() => { result.current.handledSubstract() });

        expect(result.current.counter).toBe(9);
    });

    test("should reset counter to initialValue when handleReset is called", () => {

        const { result } = renderHook(() => useCounter());

        act(() => { result.current.handledAdd() });
        act(() => { result.current.handleReset() });

        expect(result.current.counter).toBe(0);
    });
});