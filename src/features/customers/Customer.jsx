import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import { updateCustomer } from './customerSlice';
import EditCustomer from './EditCustomer';

function Customer() {
  const [showEditForm, setShowEditForm] = useState(false);
  const customerInfo = useSelector(store => store.customer);
  const dispatch = useDispatch();

  const handleEdit = () => {
    setShowEditForm(true);
  };

  const handleUpdate = fullName => {
    dispatch(updateCustomer(fullName));
    setShowEditForm(false);
  };

  return (
    <div>
      <h2>👋 Welcome, {customerInfo.fullName}</h2>;
      <button onClick={handleEdit}>Edit Customer Info</button>
      {showEditForm && <EditCustomer handleUpdate={handleUpdate} />}
    </div>
  );
}

export default Customer;
