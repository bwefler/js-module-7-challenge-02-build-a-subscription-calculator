// Lesson 7 Challenge 2 - Buid a Subscription Calculator
  
// Select elements
var subTypeElement = document.querySelector("#subscription");
var subDurationElement = document.querySelector("#months");
var result = document.querySelector(".result");
var subType = "basic";
var subDuration = 1;

// Function to calculate the cost
var updateSubscriptionDiv = function () {
  // Monthly cost for a basic subscription; selected by default.
  var monthlyCost = 5; 
  if (subType === "standard") monthlyCost = 7;
  else if (subType === "premium") monthlyCost = 10;
  
  var total = subDuration * monthlyCost;
  result.innerText = `You have chosen a ${subDuration} month ${subType} plan for $${total}`;
}

// Change event listeners
subTypeElement.addEventListener("change", function (e) {
  subType = e.target.value;
  updateSubscriptionDiv();
});
subDurationElement.addEventListener("change", function (e) {
  subDuration = Number(e.target.value);
  updateSubscriptionDiv();
});



