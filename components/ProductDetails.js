// ProductDetails.js
// Challenge 9 – New reusable component for product details
app.component('product-details', {
  props: {
    details: {
      type: Array,
      required: true
    }
  },
  template: `
    <ul>
      <li v-for="detail in details" :key="detail">{{ detail }}</li>
    </ul>
  `
});
