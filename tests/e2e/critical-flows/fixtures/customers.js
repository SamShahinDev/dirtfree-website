// tests/e2e/critical-flows/fixtures/customers.json
{
  "validCustomers": [
    {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "phone": "(555) 123-4567",
      "address": "123 Main St",
      "zipCode": "10001"
    },
    {
      "firstName": "Jane",
      "lastName": "Smith",
      "email": "jane.smith@example.com",
      "phone": "(555) 987-6543",
      "address": "456 Oak Ave",
      "zipCode": "90210"
    }
  ],
  "invalidCustomers": [
    {
      "firstName": "",
      "lastName": "Test",
      "email": "invalid-email",
      "phone": "123",
      "address": "",
      "zipCode": "00000"
    }
  ]
}