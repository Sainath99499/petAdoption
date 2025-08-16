import React, { useState } from "react";
import { createPet } from "../api";

export default function AddPetForm({ setPets }) {
  const [form, setForm] = useState({ name: "", type: "", age: "", description: "" });
  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const newPet = await createPet(form);
    setPets((prev) => [...prev, newPet]);
    setForm({ name: "", type: "", age: "", description: "" });
  };

  return (
    <form onSubmit={onSubmit}>
      <h2>Add a Pet</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={onChange} required />
      <input name="type" placeholder="Type" value={form.type} onChange={onChange} required />
      <input name="age" type="number" placeholder="Age" value={form.age} onChange={onChange} required />
      <input name="description" placeholder="Description" value={form.description} onChange={onChange} />
      <button type="submit">Add Pet</button>
    </form>
  );
}
