import React from "react";
import { adoptPet } from "../api";

export default function PetCard({ pet, setPets }) {
  const adopt = async () => {
    await adoptPet(pet._id);
    setPets((prev) => prev.map((p) => (p._id === pet._id ? { ...p, adopted: true } : p)));
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 16, borderRadius: 10 }}>
      <h3>{pet.name}</h3>
      <p>Type: {pet.type}</p>
      <p>Age: {pet.age}</p>
      <p>{pet.description}</p>
      <button onClick={adopt} disabled={pet.adopted}>
        {pet.adopted ? "✅ Adopted" : "Adopt Me"}
      </button>
    </div>
  );
}
