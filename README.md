
##Fetching Data from API
I used the `useEffect` hook to trigger a fetch request using fetch() to the API endpoint. Then I parsed the JSON response and updated the state with the restaurant data, which was in the JSON format. 

##Displaying Restaurants
Then I used the `useState` hook to store the restaurant data in the local state. I then used the `.map()` method to iterate over the stored state, dynamically rendering a `RestaurantCard` component for each item by passing the properties (name, image, price, tags) as props. Then The user interface was updated to display the restaurant cards. Which was previously provided. I only changed the `RestaurantList` component to fetch the data from the API and update the state.
