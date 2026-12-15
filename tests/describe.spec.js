import {test} from '@playwright/test';

test.describe ('Login Testcases',() => {
 test.beforeAll ('test setup',() => {
    console.log('Login Testcases Setup')
});

   test ('Login with valid user invalid pass ',() => {
    console.log('Login For valid user & invalid pass')
});

  test ('Login with invalid user invalid pass ',() => {
    console.log('Test for invalid user & invalid pass')
});

test ('Login with valid user valid pass ',() => {
    console.log('Test for valid user & valid pass')
});

test.afterAll ('test teardown',() => {
    console.log('Login Test exit')
    });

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


});
     





