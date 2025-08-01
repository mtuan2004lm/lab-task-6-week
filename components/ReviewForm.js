// ReviewForm.js
// Component to submit a review
app.component('review-form', {
  template: `
    <form class="review-form" @submit.prevent="onSubmit">
      <h3>Leave a Review</h3>

      <label for="name">Name:</label>
      <input id="name" v-model="name" required />

      <label for="review">Review:</label>
      <textarea id="review" v-model="review" required></textarea>

      <label for="rating">Rating:</label>
      <select id="rating" v-model.number="rating" required>
        <option disabled value="">Select rating</option>
        <option>5</option>
        <option>4</option>
        <option>3</option>
        <option>2</option>
        <option>1</option>
      </select>

      <!-- Challenge 11 – Would you recommend this product? -->
      <label>Would you recommend this product?</label><br />
      <input type="radio" id="recommend-yes" value="Yes" v-model="recommend" />
      <label for="recommend-yes">Yes</label>

      <input type="radio" id="recommend-no" value="No" v-model="recommend" />
      <label for="recommend-no">No</label>
      <!-- End Challenge 11 -->

      <input class="button" type="submit" value="Submit" />
    </form>
  `,
  data() {
    return {
      name: '',
      review: '',
      rating: null,
      recommend: '' // Challenge 11
    }
  },
  methods: {
    onSubmit() {
      if (this.name && this.review && this.rating && this.recommend) {
        let productReview = {
          name: this.name,
          review: this.review,
          rating: this.rating,
          recommend: this.recommend // Challenge 11
        }
        this.$emit('review-submitted', productReview)

        // Reset fields
        this.name = ''
        this.review = ''
        this.rating = null
        this.recommend = '' // Challenge 11
      } else {
        alert('Please fill out all fields.')
      }
    }
  }
})
