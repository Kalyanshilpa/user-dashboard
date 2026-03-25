const SortButtons = ({ sortByName, sortByCompany }) => {
  return (
    <div className="flex justify-center gap-4 mb-6">
      
      <button
        onClick={sortByName}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Sort by Name
      </button>

      <button
        onClick={sortByCompany}
        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
      >
        Sort by Company
      </button>

    </div>
  );
};

export default SortButtons;