import { useState, useEffect } from "react";
import axios from "axios";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import FavoriteItem from "../components/FavoriteItem/FavoriteItem";

import {
  getFavorites,
  removeFavorite,
} from "../Utils/favoriteUtils";

import "./Favorites.css";

const REACT_APP_API_URL = "https://bme-managment-system.onrender.com";

function Favorites() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const savedFavorites = getFavorites();

        const [equipmentResponse, departmentResponse] = await Promise.all([
          axios.get(
            `${REACT_APP_API_URL}/api/equipment/getEquipments`,
            {
              withCredentials: true,
            }
          ),

          axios.get(
            `${REACT_APP_API_URL}/api/departments/getDepartments`,
            {
              withCredentials: true,
            }
          ),
        ]);

        const savedEquipment = equipmentResponse.data.equipments;
        const departments = departmentResponse.data.data;

        const merged = savedFavorites.map((favorite) => {
          const equipmentItem = savedEquipment.find(
            (item) => String(item._id) === String(favorite.id)
          );

          if (!equipmentItem) return null;

          const departmentId =
            equipmentItem.departmentId?._id ||
            equipmentItem.departmentId;

          const department = departments.find(
            (item) => String(item._id) === String(departmentId)
          );

          return {
            ...equipmentItem,
            id: equipmentItem._id,
            departmentName: department ? department.name : "Not provided",
          };
        });

        setItems(merged.filter((item) => item));

      } catch (error) {
        console.log(error.response ? error.response.data : error);
      }
    };

    loadFavorites();
  }, []);

  // Remove Favorite
  const handleRemove = (equipmentId) => {
    removeFavorite(equipmentId);

    const updatedItems = items.filter(
      (item) => item.id !== equipmentId
    );

    setItems(updatedItems);
  };

  return (
    <div className="favorites-page">
      <Header />

      <main className="favorites-content">
        <h2>Equipment Requiring Review</h2>

        {items.length === 0 ? (
          <p>NO Flagged equipment at the moment.</p>
        ) : (
          items.map((item) => (
            <FavoriteItem
              key={item.id}
              item={item}
              onRemove={handleRemove}
            />
          ))
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Favorites;