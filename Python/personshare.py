from decimal import Decimal, ROUND_HALF_UP


def calculate_shares(valid):

    result = []

    for exp in valid:

        eid = exp[0]
        payer = exp[1]
        amt = exp[2]
        members = exp[3]

        count = len(members)

        share = (amt / count).quantize(
            Decimal("0.01"),
            rounding=ROUND_HALF_UP
        )

        shares = {}

        for person in members:
            shares[person] = share

        total = sum(shares.values(), Decimal("0.00"))
        rem = amt - total

        if payer in shares:
            shares[payer] += rem
        else:
            shares[payer] = rem
        assert sum(shares.values(), Decimal("0.00")) == amt
        result.append((eid, shares))

    return result
