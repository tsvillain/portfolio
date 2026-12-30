import Image from "next/image";

type Props = { icon?: string; mark?: string };

export default function AppIcon({ icon, mark }: Props) {
  return (
    <span className="app-icon" aria-hidden="true">
      {icon ? (
        <Image src={icon} alt="" width={60} height={60} unoptimized />
      ) : (
        mark
      )}
    </span>
  );
}
