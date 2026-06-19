import { Briefcase, Search, Plus } from "lucide-react";

/**
 * App header — logo/title block, search bar and global "Add" button.
 */
const Header = ({ searchQuery, onSearchChange, onAddClick }) => (
  <header className="bg-white border-b border-slate-200 px-4 py-4 md:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
    <div className="flex items-center gap-3">
      <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-100 flex items-center justify-center text-white">
        <Briefcase size={22} />
      </div>
      <div>
        <h1 className="text-xl font-extrabold text-slate-800 tracking-tight leading-none mb-1">
          JobTracker
        </h1>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Pipeline Management
        </p>
      </div>
    </div>

    <div className="flex items-center gap-3 flex-1 md:max-w-md lg:max-w-lg">
      <div className="relative flex-1 group">
        <Search 
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" 
          size={18} 
        />
        <input
          id="global-search"
          type="text"
          className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 focus:bg-white transition-all text-sm font-medium"
          placeholder="Search by company or title..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search applications"
        />
      </div>
      <button 
        id="btn-add-application" 
        className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 whitespace-nowrap active:scale-95" 
        onClick={() => onAddClick()}
      >
        <Plus size={18} strokeWidth={3} />
        <span className="hidden sm:inline">Add Application</span>
        <span className="sm:hidden">Add</span>
      </button>
    </div>
  </header>
);

export default Header;

