import { useIsFetching } from "@tanstack/react-query";

export default function TopLoadingBar() {
  const isFetching = useIsFetching();

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 inset-x-0 z-70 h-0.5 overflow-hidden pointer-events-none transition-opacity duration-200 ${
        isFetching > 0 ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="h-full w-1/3 bg-dark animate-loading-bar" />
    </div>
  );
}
