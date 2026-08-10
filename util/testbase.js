const base=require("@playwright/test")
exports.customtest=base.test.extend({ //subclass of test
testdatafororder:
{
     username:"standard_user",
     password:"secret_sauce",
     product:"Sauce Labs Backpack"
}

})