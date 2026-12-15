import {test} from '@playwright/test';

test.beforeAll ('Run before all test',() => {
    console.log("Runs Before All Test methods")
});

test.beforeEach ('Run everytime before test',() => {
    console.log("Runs Before Each Test methods")
});

test ('Test 1 Method',() => {
    console.log("Test 1 is running")
});

test ('Test 2 Method',() => {
    console.log("Test 2 is running")
});

test.afterEach ('Run everytime after test methods',() => {
    console.log("Runs After Each Test methods")
});

test.afterAll ('Run once after all',() => {
    console.log("Runs once After All Test")
});                          