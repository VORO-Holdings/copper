# VORO Cashflow
A native Copper reference application. It accepts nonnegative whole-cent amounts and returns a JSON summary, including a signed net amount. It does not access accounts, execute investments or commit capital.

```sh
copper check
copper test
copper build -o voro-cashflow
./voro-cashflow 120000 35500
```

Expected: `{"gross_cents":120000,"expense_cents":35500,"net_cents":84500}`.
Use API integration only after reviewing the output contract, limits, error codes and authorization requirements.
