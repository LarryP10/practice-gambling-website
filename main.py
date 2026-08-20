from flask import Flask, render_template, request
app = Flask(__name__)
from random import choice
from time import sleep

moneys = 1000

@app.route("/")
def home():
 return render_template("main.html", headerx1="🎰", headerx2="🎰", headerx3="🎰", moneyofme="1000")

@app.route("/result", methods=["POST"])
def gamble():
 global moneys
 diction = request.get_json() 
 c1 = diction["c1"]
 c2 = diction["c2"]
 c3 = diction["c3"]

 if c1 == c2 == c3:     
  moneys *= 2
  Result = str(moneys)
 else:
  moneys *= 0.7 
  Result = str(moneys)
 return {"Result":Result}
 
 

  




if __name__ == "__main__":
 app.run(debug=True) 