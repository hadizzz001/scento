import { withBrand } from './brand';
import { perTeCode, perTeStaffLabel } from './perTeCodes';
import { isPerTe, notOnSale } from './perTeList';

// Server-only: for a Per Te line, keep the customer's chosen fragrance names
// (only names that are on the Per Te list) and add a staff label with the PT
// code for each one, e.g. "PT015 · Scento d'Italia Creed Viking".
export function addPerTeCodes(items) {
  if (!Array.isArray(items)) return items;
  return items.map((it) => {
    if (!it) return it;
    if (!Array.isArray(it.perTeChoices)) {
      // Per Te ordered without a choice of fragrances: tell the stock room.
      return isPerTe(it) ? { ...it, perTeStaff: ['CHECK · customer did not choose fragrances'] } : it;
    }
    const choices = it.perTeChoices
      .filter((n) => typeof n === 'string')
      .slice(0, 1000)
      .map((n) => (perTeCode(n) ? withBrand(n) : `UNKNOWN: ${n.slice(0, 80)}`));
    const staff = choices.map((n) => {
      if (n.startsWith('UNKNOWN: ')) return `CHECK · ${n}`;
      const reason = notOnSale(n);
      return reason ? `CHECK · ${reason} · ${perTeStaffLabel(n)}` : perTeStaffLabel(n);
    });
    if (Number.isFinite(Number(it.quantity)) && Number(it.quantity) !== choices.length) {
      staff.push(`CHECK · quantity is ${it.quantity} but ${choices.length} fragrances were chosen`);
    }
    return { ...it, perTeChoices: choices, perTeStaff: staff };
  });
}
