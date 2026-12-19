def settlementplan(balances):

    debtors = []
    creditors = []
    settlements = []

    for person in balances:
        if balances[person] < 0:
            debtors.append([person, abs(balances[person])])
        elif balances[person] > 0:
            creditors.append([person, balances[person]])

# debtors = [
#     ["Chirag", Decimal("1858.33")],
#     ["Deepa", Decimal("525.00")],
#     ["Bhavna", Decimal("108.34")]
# ]
# creditors = [
#     ["Arun", Decimal("2491.67")]
# ]
    while debtors and creditors:
        debtors.sort(key=lambda x: x[1], reverse=True) # Sorting in Desc Only Numerical column x[1]
        creditors.sort(key=lambda x: x[1], reverse=True)
        debtor = debtors[0]
        creditor = creditors[0]

        amount = min(debtor[1], creditor[1])

        settlements.append((debtor[0], creditor[0], amount))

        debtor[1] -= amount
        creditor[1] -= amount

        if debtor[1] == 0:
            debtors.pop(0)

        if creditor[1] == 0:
            creditors.pop(0)

    return settlements
