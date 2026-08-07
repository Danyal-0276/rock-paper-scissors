"use client";

interface PlayerNameFieldsProps {
  aName: string;
  bName: string;
  onChangeA: (value: string) => void;
  onChangeB: (value: string) => void;
  aLabel?: string;
  bLabel?: string;
}

export function PlayerNameFields({
  aName,
  bName,
  onChangeA,
  onChangeB,
  aLabel = "Player 1",
  bLabel = "Player 2",
}: PlayerNameFieldsProps) {
  return (
    <div className="name-fields two-col">
      <div>
        <label htmlFor="name-a">{aLabel}</label>
        <input
          id="name-a"
          className="field-input"
          value={aName}
          onChange={(e) => onChangeA(e.target.value)}
          maxLength={24}
          autoComplete="off"
        />
      </div>
      <div>
        <label htmlFor="name-b">{bLabel}</label>
        <input
          id="name-b"
          className="field-input"
          value={bName}
          onChange={(e) => onChangeB(e.target.value)}
          maxLength={24}
          autoComplete="off"
        />
      </div>
    </div>
  );
}
