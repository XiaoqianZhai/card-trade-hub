"use client";

import { useEffect, useState } from "react";
import Avatar from "@/components/avatar";
import { getActingAs, onActingAsChanged, setActingAs } from "@/lib/acting-member";

type Member = { id: number; name: string };

export default function MemberPicker() {
  const [members, setMembers] = useState<Member[]>([]);
  const [current, setCurrent] = useState<{ id: number; name: string } | null>(null);

  useEffect(() => {
    let ignore = false;
    fetch("/api/members")
      .then((res) => res.json())
      .then((data: Member[]) => {
        if (!ignore) setMembers(data);
      })
      .catch(() => {});
    const sync = () => setCurrent(getActingAs());
    sync();
    const stopListening = onActingAsChanged(sync);
    return () => {
      ignore = true;
      stopListening();
    };
  }, []);

  return (
    <label className="member-picker">
      {current && <Avatar member={current} size={26} />}
      <span className="member-picker-label">Acting as</span>
      <select
        value={current?.id ?? ""}
        aria-label="Acting as member"
        onChange={(event) => {
          const id = Number(event.target.value);
          const member = members.find((m) => m.id === id);
          setActingAs(member ? { id: member.id, name: member.name } : null);
        }}
      >
        <option value="">nobody yet…</option>
        {members.map((member) => (
          <option key={member.id} value={member.id}>
            {member.name}
          </option>
        ))}
      </select>
    </label>
  );
}
