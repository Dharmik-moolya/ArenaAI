export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#05070A] flex items-center justify-center px-6">

      <div className="w-full max-w-md">
        {children}
      </div>

    </div>
  );
}