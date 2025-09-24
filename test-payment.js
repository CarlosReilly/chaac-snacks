// Simple test script to verify payment functionality
async function testPaymentFunctionality() {
  try {
    console.log('Testing payment functionality...');
    
    // Test 1: Get Stripe public key
    console.log('\n1. Testing Stripe public key endpoint...');
    const stripeKeyResponse = await fetch('http://localhost:5000/api/config/stripe-public-key');
    const stripeKeyData = await stripeKeyResponse.json();
    console.log('Stripe public key:', stripeKeyData.publicKey);
    
    // Test 2: Get products
    console.log('\n2. Testing products endpoint...');
    const productsResponse = await fetch('http://localhost:5000/api/products');
    const productsData = await productsResponse.json();
    console.log(`Found ${productsData.length} products`);
    console.log('First product:', productsData[0].name);
    
    // Test 3: Get cart
    console.log('\n3. Testing cart endpoint...');
    const cartResponse = await fetch('http://localhost:5000/api/cart');
    const cartData = await cartResponse.json();
    console.log('Cart ID:', cartData.cart.id);
    console.log('Cart items count:', cartData.items.length);
    
    // Test 4: Add item to cart
    console.log('\n4. Testing add to cart...');
    const addToCartResponse = await fetch('http://localhost:5000/api/cart/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        productId: productsData[0].id,
        quantity: 1
      })
    });
    
    if (addToCartResponse.ok) {
      const addToCartData = await addToCartResponse.json();
      console.log('Item added to cart successfully');
      console.log('Cart item ID:', addToCartData.id);
    } else {
      console.log('Failed to add item to cart');
    }
    
    // Test 5: Test payment endpoints (without actually processing payment)
    console.log('\n5. Testing payment endpoints...');
    
    // Test Stripe payment intent creation (this will fail without real credentials, but we can test the endpoint)
    try {
      const stripePaymentResponse = await fetch('http://localhost:5000/api/payment/stripe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: 100,
          currency: 'mxn'
        })
      });
      
      if (stripePaymentResponse.ok) {
        console.log('Stripe payment endpoint is accessible');
      } else {
        const errorData = await stripePaymentResponse.json();
        console.log('Stripe payment endpoint accessible but returned error:', errorData.error);
      }
    } catch (error) {
      console.log('Stripe payment endpoint test failed:', error.message);
    }
    
    // Test MercadoPago preference creation (this will fail without real credentials, but we can test the endpoint)
    try {
      const mercadoPagoResponse = await fetch('http://localhost:5000/api/payment/mercadopago', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: [{
            id: 'test-item',
            title: 'Test Item',
            quantity: 1,
            currency_id: 'MXN',
            unit_price: 100
          }]
        })
      });
      
      if (mercadoPagoResponse.ok) {
        console.log('MercadoPago payment endpoint is accessible');
      } else {
        const errorData = await mercadoPagoResponse.json();
        console.log('MercadoPago payment endpoint accessible but returned error:', errorData.error);
      }
    } catch (error) {
      console.log('MercadoPago payment endpoint test failed:', error.message);
    }
    
    console.log('\nAll tests completed!');
  } catch (error) {
    console.error('Test failed:', error);
  }
}

// Run the test
testPaymentFunctionality();