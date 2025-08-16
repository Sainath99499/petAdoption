import React, { useEffect, useState } from "react";
import PetList from "./components/PetList";
import AddPetForm from "./components/AddPetForm";
import { getPets } from "./api";

export default function App() {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    getPets().then(setPets);
  }, []);

  return (
    <div className="container">
      <h1>🐾 Pet Adoption Platform</h1>
      <AddPetForm setPets={setPets} />
      <PetList pets={pets} setPets={setPets} />
    </div>
  );
}
