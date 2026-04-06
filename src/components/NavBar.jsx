export default function NavBar({onOpen, search, setSearch}) {
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
        
          <a className="btn btn-ghost text-xl">Clients</a>
        </div>
        <div className="navbar-center">
            <div className="form-control">
                <input type="text" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} className="input input-bordered w-94 md:w-auto" />
            </div>
        </div>
        <div className="navbar-end">
          <a className="btn" onClick={onOpen}>
            Add Clients
          </a>
        </div>
      </div>
    </>
  );
}
