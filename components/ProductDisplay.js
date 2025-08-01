app.component('product-display', {
  template: 
    /*html*/ 
    `<div class="product-display">
      <div class="product-container">
        <div class="product-image">
          <img v-bind:src="image">
        </div>
        <div class="product-info">
          <h1>{{ title }}</h1>
  
          <p v-if="inStock">In Stock</p>
          <p v-else>Out of Stock</p>

          <div 
            v-for="(variant, index) in variants" 
            :key="variant.id" 
            @mouseover="updateVariant(index)" 
            class="color-circle" 
            :style="{ backgroundColor: variant.color }">
          </div>
          
          <p>Cart({{ cart }})</p>
  
          <button 
            class="button" 
            :class="{ disabledButton: !inStock }" 
            :disabled="!inStock" 
            v-on:click="addToCart">
            Add to Cart
          </button>

          <!-- Challenge 10 – Remove from cart button -->
          <button 
            class="button" 
            :class="{ disabledButton: cart <= 0 }" 
            :disabled="cart <= 0"
            v-on:click="removeFromCart">
            Remove from Cart
          </button>
          <!-- End challenge 10 -->
        </div>
      </div>
      <review-list v-if="reviews.length" :reviews="revies"></review-list>
      <review-form @review-submitted="addReview"></review-form>
    </div>`,
  data() {
    return {
      product: 'Socks',
      brand: 'Minhtuan',
      selectedVariant: 0,
      description: "These soft, comfortable socks are perfect for everyday wear.",
      url: 'https://shopee.vn/list/t%E1%BA%A5t%20v%E1%BB%9B.com',
      onsale: true,
      details: ["50% cotton", "30% wool", "20% polyester"],
      variants: [
          { id: 2234, color: "green", image: './assets/images/socks_green.jpg', quantity: 50 },
          { id: 2235, color: "Blue", image: './assets/images/socks_blue.jpg', quantity: 0 }
      ],
      reviews: [], 
      sizes: ["small", "medium", "large"],
      cart: 0,
    }
  },
  methods: {
    addToCart() {
      this.cart += 1;
    },
    updateVariant(index) {
      this.selectedVariant = index;
    },
    removeFromCart() {
      if (this.cart > 0) {
        this.cart -= 1;
      }
    },
    addReview(review) {
      this.reviews.push(review);
    }
  },
  computed: {
    title() {
      return this.brand + ' ' + this.product;
    },
    image() {
      return this.variants[this.selectedVariant].image;
    },
    inStock() {
      return this.variants[this.selectedVariant].quantity > 0;
    }
  }
});
