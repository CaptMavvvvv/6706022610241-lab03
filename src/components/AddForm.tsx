import { useState } from "react";
import type { FormEvent } from "react";

interface AddFormProps {
  onAdd: (name: string) => boolean;
}

export function AddForm({ onAdd }: AddFormProps) {
  const [name, setName] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault(); // กันหน้าเว็บรีเฟรช
    if (onAdd(name)) setName(""); // ล้างช่องเมื่อเพิ่มสำเร็จ
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">เพิ่ม</button>
    </form>
  );
}