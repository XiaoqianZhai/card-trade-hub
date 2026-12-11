const COLORS = [
  "#FFE9A8",
  "#FFD1C9",
  "#CFE3FF",
  "#D2F2DC",
  "#EADCFF",
  "#CDEFF0",
  "#FFD6EE",
  "#FFE3B8",
];

export default function Avatar({
  member,
  size = 28,
}: {
  member: { id: number; name: string };
  size?: number;
}) {
  const color = COLORS[member.id % COLORS.length];
  return (
    <span
      className="avatar"
      style={{ background: color, width: size, height: size, fontSize: size * 0.45 }}
      title={member.name}
    >
      {member.name.trim().charAt(0).toUpperCase()}
    </span>
  );
}
