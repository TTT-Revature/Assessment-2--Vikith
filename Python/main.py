from trip_data import expenses, friends
from decimal import Decimal, ROUND_HALF_UP
from balances import totalbalance
from personshare import calculate_shares


def validate_expenses(friends, expenses):

    valid_expenses = []
    seenid = set()

    for expense in expenses:

        expenseid = expense[0]
        payer = expense[1]
        amount = expense[2]
        split_among = expense[3]
        description = expense[4]

        if expenseid in seenid:
            print(expenseid, "- Duplicate expense ID")
            continue

        seenid.add(expenseid)

        if payer not in friends:
            print(expenseid, "- Payer not in group")
            continue

        if any(person not in friends for person in split_among):
            print(expenseid, "- Split member not in group")
            continue

        try:
            amount = Decimal(str(amount))
        except (ValueError, TypeError):
            print(expenseid, "- Non-numeric amount")
            continue

        if  amount <= 0:
            print(expenseid, "- Amount must be positive")
            continue

        valid_expenses.append(
            (expenseid, payer, amount, split_among, description)
        )

    print("---VALID EXPENSES:")
    for expense in valid_expenses:
        print(expense[0], "-", expense[1], "-", expense[2])

    return valid_expenses



def main():

    valid_expenses = validate_expenses(friends, expenses)
    expense_shares = calculate_shares(valid_expenses)


    print("\nEXPENSE SHARES:")

    for expense in expense_shares:
        print("Expense ID:", expense[0])
        for person, share in expense[1].items():
            print(person, ":", share)

    balances = totalbalance(
        friends, valid_expenses, expense_shares
    )


if __name__ == "__main__":
    main()
