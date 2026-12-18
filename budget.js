use expense_db

db.budgets.insertOne({
    _id: "B-2026-12",
    month: "2026-12",
    limits: {
        GROCERY: 12000,
        DINING: 4000,
        TRANSPORT: 3000,
        ENTERTAINMENT: 2500,
        UTILITIES: 5000
    }
})



db.transactions.insertMany([
    {
        _id: 1,
        date: ISODate("2026-12-01"),
        category: "GROCERY",
        amount: 3450,
        mode: "UPI",
        tags: ["monthly", "essentials"]
    },
    {
        _id: 2,
        date: ISODate("2026-12-02"),
        category: "TRANSPORT",
        amount: 420,
        mode: "CARD"
    },
    {
        _id: 3,
        date: ISODate("2026-12-04"),
        category: "DINING",
        amount: 1850,
        mode: "CARD",
        tags: ["weekend"]
    },
    {
        _id: 4,
        date: ISODate("2026-12-06"),
        category: "UTILITIES",
        amount: 2890,
        mode: "NETBANKING",
        tags: ["electricity"]
    },
    {
        _id: 5,
        date: ISODate("2026-12-08"),
        category: "GROCERY",
        amount: 5200,
        mode: "UPI"
    },
    {
        _id: 6,
        date: ISODate("2026-12-10"),
        category: "ENTERTAINMENT",
        amount: 1499,
        mode: "CARD",
        tags: ["subscription"]
    },
    {
        _id: 7,
        date: ISODate("2026-12-11"),
        category: "DINING",
        amount: 2700,
        mode: "UPI",
        tags: ["weekend", "party"]
    },
    {
        _id: 8,
        date: ISODate("2026-12-13"),
        category: "TRANSPORT",
        amount: null,
        mode: "CASH"
    },
    {
        _id: 9,
        date: ISODate("2026-12-14"),
        category: "GROCERY",
        amount: 4100,
        mode: "UPI",
        tags: ["essentials"]
    },
    {
        _id: 10,
        date: ISODate("2026-12-15"),
        category: "SHOPPING",
        amount: 3999,
        mode: "CARD"
    }
])


db.transactions.find({
    category: "GROCERY",
    mode: "UPI",
    amount: { $gt: 4000 }
})
// output

        {
        _id: 5,
        date: ISODate('2026-12-08T00:00:00.000Z'),
        category: 'GROCERY',
        amount: 5200,
        mode: 'UPI'
        }
        {
        _id: 9,
        date: ISODate('2026-12-14T00:00:00.000Z'),
        category: 'GROCERY',
        amount: 4100,
        mode: 'UPI',
        tags: [
            'essentials'
        ]
        }

db.transactions.find({
    tags: "weekend"
})
//output
{
    _id: 3,
    date: ISODate("2026-12-04T00:00:00.000Z"),
    category: "DINING",
    amount: 1850,
    mode: "CARD",
    tags: ["weekend"]
}
{
    _id: 7,
    date: ISODate("2026-12-11T00:00:00.000Z"),
    category: "DINING",
    amount: 2700,
    mode: "UPI",
    tags: ["weekend", "party"]
}




db.transactions.find({
    tags: { $exists: false },
    amount: { $type: 10 }
})

//output
{
    _id: 8,
    date: ISODate("2026-12-13T00:00:00.000Z"),
    category: "TRANSPORT",
    amount: null,
    mode: "CASH"
}






// 2-------
db.transactions.updateOne(
    { _id: 8 },
    { $set: { amount: 260 } }
)

{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}


db.transactions.updateMany(
    {
        category: "DINING",
        date: {
            $gte: ISODate("2026-12-01"),
            $lt: ISODate("2027-01-01")
        }
    },
    {
        $addToSet: { tags: "reviewed" }
    }
)

{
  acknowledged: true,
  insertedId: null,
  matchedCount: 2,
  modifiedCount: 2,
  upsertedCount: 0
}



db.transactions.updateMany(
    {},
    {
        $rename: { mode: "payment_mode" }
    }
)

{
  acknowledged: true,
  insertedId: null,
  matchedCount: 10,
  modifiedCount: 10,
  upsertedCount: 0
}

//3



db.transactions.aggregate([
    {
        $match: {
            date: {
                $gte: ISODate("2026-12-01"),
                $lt: ISODate("2027-01-01")
            },
            amount: { $ne: null }
        }
    },
    {
        $group: {
            _id: "$category",
            total_spend: { $sum: "$amount" }
        }
    },
    {
        $lookup: {
            from: "budgets",
            pipeline: [
                {
                    $project: {
                        limits: { $objectToArray: "$limits" }
                    }
                },
                { $unwind: "$limits" }
            ],
            as: "budget_details"
        }
    },
    {
        $addFields: {
            budget: {
                $filter: {
                    input: "$budget_details",
                    as: "b",
                    cond: { $eq: ["$$b.limits.k", "$_id"] }
                }
            }
        }
    },
    {
        $addFields: {
            budget_limit: {
                $arrayElemAt: ["$budget.limits.v", 0]
            }
        }
    },
    {
        $project: {
            _id: 0,
            category: "$_id",
            total_spend: 1,
            budget_limit: {
                $ifNull: ["$budget_limit", null]
            },
            remaining: {
                $cond: [
                    { $ne: ["$budget_limit", null] },
                    { $subtract: ["$budget_limit", "$total_spend"] },
                    null
                ]
            },
            status: {
                $cond: [
                    { $eq: ["$budget_limit", null] },
                    "NO BUDGET",
                    {
                        $cond: [
                            { $lte: ["$total_spend", "$budget_limit"] },
                            "UNDER",
                            "OVER"
                        ]
                    }
                ]
            }
        }
    },
    { $sort: { category: 1 } }
])



/*

{
  total_spend: 4550,
  category: 'DINING',
  budget_limit: 4000,
  remaining: -550,
  status: 'OVER'
}
{
  total_spend: 1499,
  category: 'ENTERTAINMENT',
  budget_limit: 2500,
  remaining: 1001,
  status: 'UNDER'
}
{
  total_spend: 12750,
  category: 'GROCERY',
  budget_limit: 12000,
  remaining: -750,
  status: 'OVER'
}
{
  total_spend: 3999,
  category: 'SHOPPING',
  budget_limit: null,
  remaining: null,
  status: 'OVER'
}
{
  total_spend: 680,
  category: 'TRANSPORT',
  budget_limit: 3000,
  remaining: 2320,
  status: 'UNDER'
}
{
  total_spend: 2890,
  category: 'UTILITIES',
  budget_limit: 5000,
  remaining: 2110,
  status: 'UNDER'
}
*/


//4



db.transactions.aggregate([
    {
        $match: {
            date: {
                $gte: ISODate("2026-12-01"),
                $lt: ISODate("2027-01-01")
            },
            amount: { $ne: null }
        }
    },
    {
        $group: {
            _id: {
                $dateTrunc: {
                    date: "$date",
                    unit: "week"
                }
            },
            weekly_spend: { $sum: "$amount" }
        }
    },
    {
        $setWindowFields: {
            sortBy: { _id: 1 },
            output: {
                running_total: {
                    $sum: "$weekly_spend",
                    window: {
                        documents: ["unbounded", "current"]
                    }
                }
            }
        }
    },
    {
        $project: {
            _id: 0,
            week_start: "$_id",
            weekly_spend: 1,
            running_total: 1
        }
    },
    { $sort: { week_start: 1 } }
])


////Output
/*
{
  weekly_spend: 5720,
  running_total: 5720,
  week_start: ISODate('2026-11-29T00:00:00.000Z')
}
{
  weekly_spend: 12289,
  running_total: 18009,
  week_start: ISODate('2026-12-06T00:00:00.000Z')
}
{
  weekly_spend: 8359,
  running_total: 26368,
  week_start: ISODate('2026-12-13T00:00:00.000Z')
}
*/

//5


db.transactions.aggregate([
    {
        $facet: {

            spend_by_mode: [
                {
                    $group: {
                        _id: "$payment_mode",
                        total_spend: { $sum: "$amount" }
                    }
                }
            ],

            top_3_expenses: [
                { $sort: { amount: -1 } },
                { $limit: 3 }
            ],

            expenses_without_tags: [
                {
                    $match: {
                        tags: { $exists: false }
                    }
                },
                {
                    $count: "total"
                }
            ]

        }
    }
])

///////output
/*
{
  spend_by_mode: [
    {
      _id: 'CASH',
      total_spend: 260
    },
    {
      _id: 'NETBANKING',
      total_spend: 2890
    },
    {
      _id: 'UPI',
      total_spend: 15450
    },
    {
      _id: 'CARD',
      total_spend: 7768
    }
  ],
  top_3_expenses: [
    {
      _id: 5,
      date: ISODate('2026-12-08T00:00:00.000Z'),
      category: 'GROCERY',
      amount: 5200,
      payment_mode: 'UPI'
    },
    {
      _id: 9,
      date: ISODate('2026-12-14T00:00:00.000Z'),
      category: 'GROCERY',
      amount: 4100,
      tags: [
        'essentials'
      ],
      payment_mode: 'UPI'
    },
    {
      _id: 10,
      date: ISODate('2026-12-15T00:00:00.000Z'),
      category: 'SHOPPING',
      amount: 3999,
      payment_mode: 'CARD'
    }
  ],
  expenses_without_tags: [
    {
      total: 4
    }
  ]
}
  */