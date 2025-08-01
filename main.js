const app = Vue.createApp({
    data() {
        return {
            product: 'Socks',
            brand: 'Minhtuan',
            selectedVariant: 0,
            // CHALLENGE 2
            description: "These soft, comfortable socks are perfect for everyday wear.",
            // CHALLENGE 3
            url: 'https://shopee.vn/list/t%E1%BA%A5t%20v%E1%BB%9B.com',
            // CHALLENGE 4
            onsale: true,
            // Product details
            details: ["50% cotton", "30% wool", "20% polyester"],
            variants: [
                { id: 2234, color: "green", image: './assets/images/socks_green.jpg', quantity: 50 },
                { id: 2235, color: "Blue", image: './assets/images/socks_blue.jpg', quantity: 0 }
            ],
            // CHALLENGE 5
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
        //challenge 6
        removeFromCart() {
            if (this.cart > 0) {
                this.cart -= 1;
            }
        }
        //end challenge 6
    },
    computed: {
        title() {
            return this.brand + ' ' + this.product;
        },
        image() {
            return this.variants[this.selectedVariant].image;
        },
        instock() {
            return this.variants[this.selectedVariant].quantity;
        }
    }
});
