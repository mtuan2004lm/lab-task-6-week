app.component('review-list', {
  props: {
    reviews: {
      type: Array,
      required: true
    }
  },
  template: 
  `
    <div class="review-container">
      <h3>Reviews:</h3>
      <ul>
        <li v-for="(review, index) in reviews" :key="index">
          <p><strong>{{ review.name }}</strong> rated it {{ review.rating }} stars</p>
          <p>"{{ review.review }}"</p>

           Challenge 11 
          <p>Recommendation: {{ review.recommend }}</p>
          <!-- End Challenge 11 -->
        </li>
      </ul>
    </div>
  `
})
