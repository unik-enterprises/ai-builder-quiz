export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden max-w-md mx-auto w-full rounded-[28px] bg-card px-6 py-10 sm:px-8 sm:py-12 min-h-[560px] flex flex-col">
      {children}
    </div>
  );
}
