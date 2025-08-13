import React, { useState, useEffect } from 'react';
import { getUsers } from '../Services/UserRegistrationService';
import { useNavigate } from 'react-router-dom';

const EmployeeList = () => {
  const [filters, setFilters] = useState({
    name: '',
    gender: '',
    state: ''
  });
  
  const [users, setUsers] = useState([]);
  const [allUser,setAllUsers]=useState([]);
  const navigate=useNavigate();
  
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const GoToAddUserPage=async()=>{
    navigate("/AddEmployee")
  }

 
  const states = ['Delhi', 'UP'];
  const genders = ['Male', 'Female'];

//   useEffect(() => {
//     fetchUsers();
//   }, [currentPage, filters]);
useEffect(()=>{
getUserData();
},[])

const getUserData=async()=>{
    try{
    const result = await getUsers(); 
    console.log(result);
    if(result.status=="Success"){
      await setUsers(result.data);
      console.log(users);
    }
        

    }catch(error){

    }
    finally{

    }
}

const fetchUserData=async()=>{
    try{
const result = await getUserData(formData); 
        

    }catch(error){
        console.log(error);

    }
}
  const fetchUsers = async () => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate loading
      
    let filteredUsers = [...users]; // start from full list

if (filters.name?.trim()) {
  const searchTerm = filters.name.toLowerCase();
  filteredUsers = filteredUsers.filter(user => 
    (user.name && user.name.toLowerCase().includes(searchTerm)) ||
    (user.email && user.email.toLowerCase().includes(searchTerm))
  );
}
if (filters.gender) {
  filteredUsers = filteredUsers.filter(user => user.gender === filters.gender);
}

// Filter by State
if (filters.state) {
  filteredUsers = filteredUsers.filter(user => user.stateId === filters.state);
}

setFilteredUsers(filteredUsers);
      
    //   if (filters.gender) {
    //     filteredUsers = filteredUsers.filter(user => user.gender === filters.gender);
    //   }
      
    //   if (filters.state) {
    //     filteredUsers = filteredUsers.filter(user => user.state === filters.state);
    //   }
      
      setUsers(filteredUsers);
      setTotalPages(Math.ceil(filteredUsers.length / 5)); // 5 items per page
      
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
    setCurrentPage(1); 
  };

  const handleSearch = () => {
    setCurrentPage(1);
    fetchUsers();
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const clearFilters = () => {
    setFilters({
      name: '',
      gender: '',
      state: ''
    });
    setCurrentPage(1);
  };

  const getPaginationItems = () => {
    const items = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    
    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    for (let i = start; i <= end; i++) {
      items.push(i);
    }
    
    return items;
  };

  return (
    <>
     
      
      <div className="container-fluid py-4">
        <div className="row">
          <div className="col-12">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-primary text-white py-3">
                <h4 className="mb-0 fw-bold">
                  <i className="fas fa-users me-2"></i>
                  User Management
                </h4>
                              <button onClick={()=>GoToAddUserPage()}>Back</button>

              </div>
              
              <div className="card-body">
                {/* Filters Section */}
                <div className="row mb-4 align-items-end">
                  <div className="col-12">
                    <div className="d-flex align-items-center mb-3">
                      <h6 className="mb-0 me-3 fw-semibold text-muted">Filters:</h6>
                    </div>
                  </div>
                  
                  <div className="col-lg-3 col-md-6 mb-3">
                    <label className="form-label small fw-semibold text-muted">Search by Name/Email</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter employee name or email"
                      name="name"
                      value={filters.name}
                      onChange={handleFilterChange}
                    />
                  </div>
                  
                  <div className="col-lg-2 col-md-6 mb-3">
                    <label className="form-label small fw-semibold text-muted">Gender</label>
                    <select
                      className="form-select"
                      name="gender"
                      value={filters.gender}
                      onChange={handleFilterChange}
                    >
                      <option value="">Select Gender</option>
                      {genders.map(gender => (
                        <option key={gender} value={gender}>{gender}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="col-lg-2 col-md-6 mb-3">
                    <label className="form-label small fw-semibold text-muted">State</label>
                    <select
                      className="form-select"
                      name="state"
                      value={filters.state}
                      onChange={handleFilterChange}
                    >
                      <option value="">Select State</option>
                      {states.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="col-lg-3 col-md-6 mb-3">
                    <div className="d-flex gap-2">
                      <button 
                        className="btn btn-primary px-4"
                        onClick={handleSearch}
                        disabled={loading}
                      >
                        <i className="fas fa-search me-2"></i>
                        Search
                      </button>
                      <button 
                        className="btn btn-outline-secondary px-3"
                        onClick={clearFilters}
                      >
                        <i className="fas fa-times me-2"></i>
                        Clear
                      </button>
                    </div>
                  </div>
                </div>

                {/* Results Count */}
                <div className="row mb-3">
                  <div className="col-12">
                    <p className="text-muted mb-0">
                      <i className="fas fa-info-circle me-2"></i>
                      {/* Showing {users.length} result{users.length !== 1 ? 's' : ''} */}
                    </p>
                  </div>
                </div>

                {/* Loading Spinner */}
                {loading && (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="text-muted mt-2">Loading users...</p>
                  </div>
                )}

                {/* Users Table */}
                {!loading && (
                  <div className="table-responsive">
                    <table className="table table-hover table-bordered">
                      <thead className="table-light">
                        <tr>
                          <th scope="col" className="text-center" style={{width: '80px'}}>Reg. No.</th>
                          <th scope="col" className="text-center" style={{width: '80px'}}>Photo</th>
                          <th scope="col">Name <i className="fas fa-envelope ms-2 text-muted"></i> Email</th>
                          <th scope="col" className="text-center" style={{width: '120px'}}>Gender</th>
                          <th scope="col" className="text-center" style={{width: '120px'}}>State</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.length > 0 ? (
                          users.map((user, index) => (
                            <tr key={user.regNo} className="align-middle">
                              <td className="text-center fw-semibold">{index+1}</td>
                              <td className="text-center">
                                <img 
src={user?.photo || "/Image/istockphoto-1337144146-612x612.jpg"}
                                //   alt={`${user.name}'s photo`}
                                  className="rounded-circle border border-2 border-light shadow-sm"
                                  style={{width: '50px', height: '50px', objectFit: 'cover'}}
                                />
                              </td>
                              <td>
                           
                                <div>
  <div className="fw-semibold text-dark">
    <a href={`mailto:${user.email}`} className="text-decoration-none text-dark">
      {user.name}
    </a>
  </div>
  <div className="text-muted small">
    <i className="fas fa-envelope me-1"></i>
    {user.email}
  </div>
</div>
                              </td>
                              <td className="text-center">
                               <span>
  <i ></i>
  {user.gender}
</span>
                              </td>
                              <td className="text-center">
                                <span className="badge bg-secondary">
                                  <i className=""></i>
                                  {user?.stateName}
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="5" className="text-center py-5 text-muted">
                              <i className="fas fa-users fa-3x mb-3 text-light"></i>
                              <div className="h5">No users found</div>
                              <p>Try adjusting your search criteria</p>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Pagination */}
                {!loading && users.length > 0 && totalPages > 1 && (
                  <div className="row mt-4">
                    <div className="col-12">
                      <nav aria-label="User pagination">
                        <ul className="pagination justify-content-center mb-0">
                          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                            <button 
                              className="page-link"
                              onClick={() => handlePageChange(currentPage - 1)}
                              disabled={currentPage === 1}
                            >
                              <i className="fas fa-chevron-left"></i>
                            </button>
                          </li>
                          
                          {currentPage > 3 && (
                            <>
                              <li className="page-item">
                                <button className="page-link" onClick={() => handlePageChange(1)}>1</button>
                              </li>
                              {currentPage > 4 && (
                                <li className="page-item disabled">
                                  <span className="page-link">...</span>
                                </li>
                              )}
                            </>
                          )}
                          
                          {getPaginationItems().map(page => (
                            <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                              <button 
                                className="page-link"
                                onClick={() => handlePageChange(page)}
                              >
                                {page}
                              </button>
                            </li>
                          ))}
                          
                          {currentPage < totalPages - 2 && (
                            <>
                              {currentPage < totalPages - 3 && (
                                <li className="page-item disabled">
                                  <span className="page-link">...</span>
                                </li>
                              )}
                              <li className="page-item">
                                <button className="page-link" onClick={() => handlePageChange(totalPages)}>{totalPages}</button>
                              </li>
                            </>
                          )}
                          
                          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                            <button 
                              className="page-link"
                              onClick={() => handlePageChange(currentPage + 1)}
                              disabled={currentPage === totalPages}
                            >
                              <i className="fas fa-chevron-right"></i>
                            </button>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeeList;