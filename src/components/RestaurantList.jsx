import React, { useState, useEffect } from "react";
import RestaurantCard from "./RestaurantCard";

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
// used fetch funtion to call the api and the ui was previoously stuctured so I just tweaked some parts. That's it.
  useEffect(() => {
    fetch("https://gist.githubusercontent.com/deliveroo-interviews/fc29b2ae38280bf30f4d022a68f96a86/raw/497f74503512fc1a873c9d9eb7d3a655ebadf138/web_restaurant_list.json")
      .then((response) => response.json())
      .then((data) => setRestaurants(data.body.restaurants))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div className="restaurants">
      <div className="container">
        <p className="restaurants__count">{restaurants.length} Restaurants</p>
        <div className="restaurants__list">
          {restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              name={restaurant.name}
              imageUrl={restaurant.image}
              price={restaurant.price}
              tags={restaurant.tags}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
export default RestaurantList;