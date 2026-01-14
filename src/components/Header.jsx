const Header = () => {
  return (
    <header className="flex justify-between items-center p-4 bg-black text-white">
      <h1 className="text-xl font-bold">TTN-MDb</h1>
      <div className="flex items-center gap-2">
        <span>Komal Gupta</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="User"
          className="rounded-full"
        />
      </div>
    </header>
  );
};

export default Header;
