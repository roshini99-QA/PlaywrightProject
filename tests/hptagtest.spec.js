import {test} from '@playwright/test';

test.describe ('HomePage Testcases',() => {
    test.beforeAll ('test setup',() => {
       console.log('HomePage Testcases Setup')
   });  
   
   test.beforeEach ('run homepage before test',() => {
    console.log(" Before Each HomePage methods")
});

test ('verify HomePage Title',() => {
    console.log('Test HomePage Title')
}); 

test ('verify menu items',() => {
    console.log('Test HomePage menu items')
    }); 

test ('verify add to cart',() => {
    console.log('Test HomePage add to cart')
    });

    test.afterAll ('test teardown',() => {
    console.log('HomePage Test exit')
    });




}); 