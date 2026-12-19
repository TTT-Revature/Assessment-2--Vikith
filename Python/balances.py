
from decimal import Decimal

def totalbalance(friends, valid_expenses, expense_shares):

    balances = {}

    for person in friends:
        balances[person] = Decimal("0.00")

    for expense in valid_expenses:
        payer = expense[1]
        amount = expense[2]
        balances[payer] += amount
        
    for expense in expense_shares:
        shares = expense[1]

        for person in shares:
            balances[person] -= shares[person]

    total = sum(balances.values(), Decimal("0.00"))

    assert total == Decimal("0.00")

    print("\nNET BALANCES:")

    for person in balances:
        print(person, ":", balances[person])

    return balances
