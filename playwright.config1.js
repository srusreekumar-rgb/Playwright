//const { expect } = require("@playwright/test");

const { devices } = require("@playwright/test")

const config=({
  testDir:'./tests',
  retries:1,
  workers:2,
  timeout:40*1000,
  expect:{
    timeout:40*1000,
  },
  reporter:'html',
  projects:[
    {
      name:'safari',
  use:{
    browserName:'webkit',
    headless:true,
    screenshot:'on',
    trace:'on',
   ignoreHttpsErrors: true,

  },
},
{
  name:'chrome',
  use:{
    browserName:'chromium',
    headless:false,
    screenshot:'off',
    trace:'on',
    //viewport:{width:720,height:720},
    ignoreHttpsErrors: true,
    Permissions:['geolocation'],
    video:'retain-on-failure',
    //...devices['iPhone 11']
  }
}
  ]
})
module.exports=config