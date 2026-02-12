


function Filter({ onFilter }) {
  return (
    <select onChange={e => onFilter(e.target.value)}>
      <option value="All">All</option>
      <option value="active">Active</option>
      <option value="quiet">Quiet</option>
      <option value="dead">Dead</option>
      <option value="agent">Israeli Agent</option>
    </select>
  );
}

export default Filter