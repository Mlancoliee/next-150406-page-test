import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Link href={'/ssr'} style={{ color: 'blue' }}>To ssr</Link>
      <Link href={'/ssg'} style={{ color: 'green' }}>To ssg</Link>
      <Link href={'/isr'} style={{ color: 'red' }}>To isr</Link>
    </div>
  );
}