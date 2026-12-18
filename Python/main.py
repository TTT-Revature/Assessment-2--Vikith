from trip_data import expenses, friends
from decimal import Decimal, ROUND_HALF_UP
from balances import totalbalance
from personshare import calculate_shares
from settlement import settlementplan
from report import summaryreport, printsettlemnet, printrejection


def validate(friends, expenses, include_rejections=False):
    valid_exp = []
    rejected = []
    seenid = set()

    for expense in expenses:

        expenseid = expense[0]
        payer = expense[1]
        amount = expense[2]
        split_among = expense[3]
        description = expense[4]

        if expenseid in seenid:
            rejected.append((expenseid, "Duplicate expense ID"))
            continue

        seenid.add(expenseid)

        if payer not in friends:
            rejected.append((expenseid, "Payer not in group"))
            continue

        if any(person not in friends for person in split_among):
            rejected.append((expenseid, "Split member not in group"))
            continue
        try:
            amount = Decimal(str(amount))
        except (ValueError, TypeError):
            rejected.append((expenseid, "Non-numeric amount"))
            continue

        if  amount <= 0:
            rejected.append((expenseid, "Amount must be positive"))
            continue
        valid_exp.append(
            (expenseid, payer, amount, split_among, description)
        )
    print("---VALID EXPENSES:")
    for expense in valid_exp:
        print(expense[0], "-", expense[1], "-", expense[2])
    if include_rejections:
        return valid_exp, rejected
    return valid_exp
 
def main():
    valid_exp, rejected = validate(
        friends, expenses, include_rejections=True
    )
    expense_shares = calculate_shares(valid_exp)

    print("\nEXPENSE SHARES:")
    for expense in expense_shares:
        print("Expense ID:", expense[0])
        for person, share in expense[1].items():
            print(person, ":", share)

    balances = totalbalance(
        friends, valid_exp, expense_shares
    )

    settlements = settlementplan(balances)
    summaryreport(friends, valid_exp, expense_shares, balances)
    printsettlemnet(settlements)
    printrejection(rejected)


if __name__ == "__main__":
    main()




