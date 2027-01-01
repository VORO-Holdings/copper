# Copper VORO underwriting engine

Native candidate port of the pure `underwrite()` calculation in VORO's existing `public/investment-engine.js` (VORO Site R79 source commit `973ad640549b5b016eb147313260ec2651fb243f`). The same nine numeric inputs, monthly amortization, stable log1p/expm1 calculation, DSCR, cash-on-cash, cap rate, payback and four revenue scenarios are represented. The CLI rejects invalid numeric inputs. Output is review data, not an investment authorization.

```sh
copper check
copper test
copper build -o voro-underwriting
./voro-underwriting 890000 35 142000 37000 9000 6.5 20 15000 20000
```

This candidate is deliberately separate from the live site. JS-only input distinctions (missing/string/null) must be enforced by the boundary; the typed Copper function takes numeric fields only. The application integration must preserve the existing null semantics, policy review, audit trail, cash/ratio tolerances, security and rollback. It is not a live production substitution.
