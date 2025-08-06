import { test,expect, chromium} from '@playwright/test'
import { loginDemo} from '../pages/pomlocator';


// test.afterEach(async()=>{

// });


// test.afterAll(async ({page}) => {
   
//   await page.close();

    //  });


test('login',async ({page})=>{
 
// //    const browser =await chromium.launch();
// //    const context=await browser.newContext();
// //    const page=await context.newPage();




   await page.goto("https://lrpv2atesting.solverminds.net/main");
   await expect(page.locator("(//div[@id='loginlogo']//following::label)[1]")).toHaveText('SOLVERMINDS');

   

   
   await page.locator("//input[@id='nfr_login_authname']").fill("superuser");
   await page.locator("//input[@id='nfr_login_authid']").fill("P@ssw0rd");


   //take a screenshort
  await expect(page).toHaveScreenshot('tc_01.png');

   const value = await page.locator("#nfr_login_authid").inputValue();
   console.log(value);
   
   

   await page.locator("//button[@id='nfr_login_btnlogin']").click();
//    await page.keyboard.press('control+a');
   await page.keyboard.press('Control+A');
   await page.keyboard.press("Control+C");
   
   await page.keyboard.press('ArrowUp');


   await page.keyboard.down("Control");
   await page.keyboard.up("Control");

// file upload
 const vari ="/..testdata";
 await page.locator("").setInputFiles(vari);
   
//screenshot


await expect(page).toHaveScreenshot("tc_02.png");

//waitforselector

await page.waitForSelector("",{timeout:3000,state:'visible'});

await page.waitForTimeout(3000);


 

  
});


test('program',async({page})=>{

 


//aseding and desending values:


const numbers: number[] = [60, 5, 8, 2, 1];

// Ascending sort (smallest → largest)
numbers.sort((a, b) => a - b);
console.log("Ascending:", numbers); // [1, 2, 5, 8, 60]

// Descending sort (largest → smallest)
numbers.sort((a, b) => b - a);
console.log("Descending:", numbers);

});


test('rework',async({page})=>{

await page.locator("").click();
await page.locator("").dblclick();
await page.locator("").clear();
await page.locator("").fill("");
await page.locator("").hover();
await page.mouse.move(23,33);
await page.locator("").click({button:'right'});

await expect(page).toHaveScreenshot('tc_06.png');

 const value="";
 await page.locator("").setInputFiles(value);

 await page.waitForTimeout(344);
 await page.waitForSelector("",{timeout:3000,state:'visible'})



});

// test('constvariable',async ()=>{
// //const
// const a=20;
//        b=10; // here i can't re assign the value and redeclear the value


//        //let
//        let b=20;
//            b=30;
//         let b=32;   // here i will re assign the value, but i can't redecler the value

//         //var

//         var c=10;
//         var c= 21;
//         var c=40;  // here i will re assign the redeclear the values

// });

test('demo',async ({page})=>{

    const loginpage =new loginDemo(page);


   await page.goto("https://lrpv2atesting.solverminds.net/main");
   await expect(page.locator("(//div[@id='loginlogo']//following::label)[1]")).toHaveText('SOLVERMINDS');

  
     await loginpage.userNameInputvalue.fill("superuser")
     await loginpage.passwordNameInputValue.fill("P@ssw0rd");
     await loginpage.loginButton.click();
    

})