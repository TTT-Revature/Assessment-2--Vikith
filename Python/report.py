
from decimal import Decimal

def summaryreport(friends, valid_expenses, expense_shares, balances):
    paid = {}
    share = {}
    for person in friends:
        paid[person] = Decimal("0.00")
        share[person] = Decimal("0.00")

    for expense in valid_expenses:
        payer = expense[1]
        amount = expense[2]
        paid[payer] += amount

    for expense in expense_shares:
        shares = expense[1]

        for person in shares:
            share[person] += shares[person]

    print("\nSUMMARY TABLE")
    print("-" * 65)
    print(f"{'Person':<15}{'Paid':>15}{'Share':>15}{'Net':>15}")
    print("-" * 65)
    for person in friends:
        print(
            f"{person:<15}"
            f"{paid[person]:>15.2f}"
            f"{share[person]:>15.2f}"
            f"{balances[person]:>15.2f}"
        )
    print("-" * 65)


def print_settlements(settlements):
    print("\nSETTLEMENT PLAN")
    print("-" * 40)
    if not settlements:
        print("No settlements required")
        return

    for payment in settlements:
        print(payment[0], "pays", payment[1], "₹", payment[2])

def print_rejections(rejected_expenses):
    print("\nREJECTED EXPENSES")
    print("-" * 40)
    if not rejected_expenses:
        print("No rejected expenses")
        return
    for expense in rejected_expenses:
        print(expense[0], "-", expense[1])
