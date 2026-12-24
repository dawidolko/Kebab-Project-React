/* The party calculator: nobody goes hungry and the sum is right. */
import { planParty, splitGuests } from "./party.js";

test("every guest gets one kebab, whatever the shares", () => {
  for (let guests = 1; guests <= 60; guests += 1) {
    for (const shares of [[1, 1, 1], [4, 5, 3], [10, 0, 1], [0, 0, 2]]) {
      const counts = splitGuests(guests, shares);
      expect(counts.reduce((sum, count) => sum + count, 0)).toBe(guests);
      expect(counts.filter((count, i) => shares[i] === 0 && count > 0)).toEqual([]);
    }
  }
});

test("the total follows the menu and the size", () => {
  const plan = planParty({ guests: 3, size: "regular", shares: { lamb: 1, chicken: 1, falafel: 1 }, desserts: null });
  expect(plan.total).toBe(1299 + 1149 + 1099);
  expect(plan.perGuest).toBe(1182);
  expect(plan.shopping).toEqual({ lamb: 200, chicken: 200, falafel: 5 });
});

test("desserts are shared out evenly", () => {
  const plan = planParty({ guests: 4, size: "small", shares: { lamb: 1 }, desserts: ["baklava", "rice-pudding", "sticky-date-cake"] });
  expect(plan.sweets.map((line) => line.qty)).toEqual([2, 1, 1]);
  expect(plan.lines).toHaveLength(1);
});

test("no shares, no plan", () => {
  expect(planParty({ guests: 5, size: "regular", shares: {}, desserts: null }).lines).toEqual([]);
});
