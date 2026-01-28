const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-4">
          Dashboard
        </h2>

        <p className="mb-2">
          <span className="font-semibold">Name:</span> {user.name}
        </p>

        <p className="mb-2">
          <span className="font-semibold">Email:</span> {user.email}
        </p>

        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
          className="w-full mt-4 bg-red-600 text-white p-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </div>
    </>
  );
};

export default Dashboard;
