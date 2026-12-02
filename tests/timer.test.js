import test from "node:test";
import assert from "node:assert/strict";
import { levelSeconds, resetTimerState } from "../src/domain/timer.js";

const LEVELS = [
  { smallBlind: 50, bigBlind: 100, ante: 0, duration: 20 },
  { smallBlind: 100, bigBlind: 200, ante: 0, duration: 20 },
  { smallBlind: 150, bigBlind: 300, ante: 25, duration: 15 },
];

test("converts level duration from minutes to seconds", () => {
  assert.equal(levelSeconds({ duration: 20 }), 1200);
  assert.equal(levelSeconds({ duration: 5 }), 300);
});

test("treats a missing or invalid duration as zero", () => {
  assert.equal(levelSeconds(undefined), 0);
  assert.equal(levelSeconds({}), 0);
  assert.equal(levelSeconds({ duration: -5 }), 0);
});

test("resets to level 1 with the full duration of the current preset", () => {
  assert.deepEqual(resetTimerState(LEVELS), {
    currentLevelIndex: 0,
    remaining: 1200,
    isRunning: false,
    endTime: null,
  });
});

test("reset is independent of the previous timer state", () => {
  const previous = { currentLevelIndex: 2, remaining: 42, isRunning: true, endTime: 1 };
  const next = resetTimerState(LEVELS);

  assert.notEqual(next.currentLevelIndex, previous.currentLevelIndex);
  assert.equal(next.isRunning, false);
  assert.equal(next.endTime, null);
  assert.equal(next.remaining, levelSeconds(LEVELS[0]));
});

test("resets to a safe empty state when there are no levels", () => {
  assert.deepEqual(resetTimerState([]), {
    currentLevelIndex: 0,
    remaining: 0,
    isRunning: false,
    endTime: null,
  });
  assert.deepEqual(resetTimerState(undefined).remaining, 0);
});
