import {test} from '@playwright/test';

test('Verify Login Page', {tag:"@smoke"}, async () => {
    console.log("Login Page Test")
});

test('Verify Home Page', {tag:"@regression"}, async () => {
    console.log("Home Page Test")
});

test('Verify Product Page', {tag:"@smoke"}, async () => {
    console.log("Product Page Test")
});

test('Verify Cart Page', {tag:["@sanity","@regression"]}, async () => {
    console.log("Cart Page Test")
});

test('Verify Payment Page', {tag:"@sanity"}, async () => {
    console.log("Payment Page Test")
});

test('@smoke Verify Checkout Page', async () => {
    console.log("Checkout Page Test")

});  