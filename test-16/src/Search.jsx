
function Search({ onSearch }) {
  return (
    <>
    <input
      type="text"
      placeholder="Search by name..."
      onChange={e => onSearch(e.target.value)}/>
    <input
      type="text"
      placeholder="Search by attacks..."
      onChange={e => onSearch(e.target.value)}  
    />
    </>
  );
}

export default Search;

