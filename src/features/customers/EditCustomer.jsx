import { useState } from 'react';

function EditCustomer(props) {
  const [fullName, setFullName] = useState('');

  const handleUpdate = () => {
    props.handleUpdate(fullName);
  };

  return (
    <div>
      <h2>Update Existing Customer</h2>
      <div className='inputs'>
        <div>
          <label>Customer full name</label>
          <input value={fullName} onChange={e => setFullName(e.target.value)} />
        </div>

        <button onClick={handleUpdate}>Update customer</button>
      </div>
    </div>
  );
}

export default EditCustomer;
