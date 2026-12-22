import type { Equipment } from "../types";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentRow({ item, onBorrow, onReturn, onRemove }: RowProps) {
  const free = item.status === "available";
  const label = free ? "ว่าง" : `${item.borrowedBy}ยืม`;

  return (
    <li className={free ? "row free" : "row busy"}>
      <span>{`${item.name} · ${label}`}</span>
      {free ? (
        <button type="button" onClick={() => onBorrow(item.id)}>ยืม</button>
      ) : (
        <button type="button" onClick={() => onReturn(item.id)}>คืน</button>
      )}
      <button type="button" onClick={() => onRemove(item.id)}>ลบ</button>
    </li>
  );
}