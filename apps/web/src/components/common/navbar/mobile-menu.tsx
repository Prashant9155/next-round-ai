const MobileMenu = () => {
  return (
    <button className="flex items-center md:hidden">
      <div className="space-y-1">
        <span className="block h-0.5 w-6 bg-white" />
        <span className="block h-0.5 w-6 bg-white" />
        <span className="block h-0.5 w-6 bg-white" />
      </div>
    </button>
  );
};

export default MobileMenu;