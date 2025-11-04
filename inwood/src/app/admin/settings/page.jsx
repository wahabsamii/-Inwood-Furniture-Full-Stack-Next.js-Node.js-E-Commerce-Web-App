export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text">Settings</h1>
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <p className="text-gray-600 mb-4 text">
          Here you can manage your store settings, themes, and admin preferences.
        </p>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Store Name</label>
            <input
              type="text"
              className="w-full text p-2 border rounded-md"
              placeholder="Furniture Hub"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text">Currency</label>
            <select className="w-full p-2 border rounded-md text">
              <option>USD</option>
              <option>PKR</option>
              <option>EUR</option>
            </select>
          </div>
          <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md text">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
