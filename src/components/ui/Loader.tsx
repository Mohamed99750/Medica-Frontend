const Loader = () => {
  return (
    <div className="fixed inset-0 flex space-x-2 z-20 justify-center items-center !bg-primary h-screen">
      <div className="h-6 w-6 bg-secondary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="h-6 w-6 bg-secondary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="h-6 w-6 bg-secondary rounded-full animate-bounce"></div>
    </div>
  );
};

export default Loader;
