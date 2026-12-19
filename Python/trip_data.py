friends = ["Arun", "Bhavna", "Chirag", "Deepa"] 

# (expense_id, paid_by, amount, split_among, description) 

expenses = [ 
    ("X1", "Arun",   4800,   ["Arun", "Bhavna", "Chirag", "Deepa"], "Hotel night 1"), 
    ("X2", "Bhavna", 1200,   ["Arun", "Bhavna", "Chirag"],          "Dinner"), 
    ("X3", "Chirag", 900,    ["Chirag", "Deepa"],                   "Cab"), 
    ("X4", "Deepa",  "1500", ["Arun", "Bhavna", "Chirag", "Deepa"], "Breakfast"),   # amount as text 
    ("X5", "Arun",   -300,   ["Arun", "Bhavna"],                    "Snacks"),      # negative amount 

    ("X6", "Esha",   600,    ["Arun", "Esha"],                      "Tickets"),     # Esha is not in the group 

    ("X2", "Bhavna", 1200,   ["Arun", "Bhavna", "Chirag"],          "Dinner"),      # entered twice 

    ("X7", "Bhavna", 1000,   ["Arun", "Bhavna", "Chirag"],          "Museum"),      # does not split evenly 
    
    ("X8", "Deepa",2000, [ "Arun", "Bhavna","Kiran"    ], "Juice") #For Testing Purpose

] 
