import React, { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser ,getState,getCities} from '../Services/UserRegistrationService';
import axios from 'axios';
const AddEmployee = () => {
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    dateOfBirth: '',
    email: '',
    mobile: '',
    phone: '',
    stateId: '',
    cityId: '1916ad55-75e5-42bf-aa08-22e3d142a6ce',
    hobbies: [],
    photo: null,
    agreeTerms: false
  });
const navigate=useNavigate();
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const states = ['Delhi', 'UP'];
  const cities = {
    Delhi: ['Delhi', 'New Delhi'],
    UP: ['Noida', 'Lucknow']
  };
  const [state,setState]=useState([]);
  const [city,setCity]=useState([]);

const fetchStateData=async()=>{
    try{
        const getStateData=await getState();
        console.log("Data",getStateData);
        if(getStateData.status=="Success"){
            await setState(getStateData.data);
        }

    }catch(error){

    }
}
const fetchCityData=async(stateId)=>{
    try{
        const getCityData=await getCities(stateId);
        console.log("GetCityData",getCityData);

    }catch(error){

    }
}

  useEffect(()=>{
     fetchStateData();
  },[])

  const hobbies = ['Chess', 'Cricket', 'Football', 'Hockey'];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleHobbyChange = (hobby) => {
    setFormData(prev => ({
      ...prev,
      hobbies: prev.hobbies.includes(hobby) 
        ? prev.hobbies.filter(h => h !== hobby)
        : [...prev.hobbies, hobby]
    }));
  };
const handleStateChange = async(e) => {
  const selectedStateId = e.target.value;
  setFormData(prev => ({
    ...prev,
    stateId: selectedStateId, // store the state id
    cityId: '' // reset city when state changes
  }));

  if (errors.state) {
    setErrors(prev => ({ ...prev, state: '' }));
  }

if (selectedStateId) {
    try {
      const cityList = await getCities(selectedStateId); 
      if(cityList.status=="Success"){
       await  setCity(cityList.data);
      }
      console.log("City",cityList);
      //setCities(cityList.data); 
    } catch (error) {
      console.error("Error fetching cities", error);
    }
  }

};
const handleCityChange = async(e) => {
  const selectedCityId = e.target.value;
  setFormData(prev => ({
    ...prev,
    cityId: selectedCityId, // store the state id
     // reset city when state changes
  }));

  if (errors.city) {
    setErrors(prev => ({ ...prev, city: '' }));
  }



};
//   const handleStateChange = (e) => {
//     const selectedState = e.target.value;
//     setFormData(prev => ({
//       ...prev,
//       state: selectedState,
//       city: '' // Reset city when state changes
//     }));
    
//     if (errors.state) {
//       setErrors(prev => ({ ...prev, state: '' }));
//     }
//   };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({
      ...prev,
      photo: file
    }));
    
    if (errors.photo) {
      setErrors(prev => ({ ...prev, photo: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length > 25) {
      newErrors.name = 'Name must not exceed 25 characters';
    }
    
    // Gender validation
    if (!formData.gender) {
      newErrors.gender = 'Please select gender';
    }
    
    // Date of birth validation
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }
    
    // Email validation (optional but must be valid if provided)
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Contact validation (at least one required)
    if (!formData.mobile && !formData.phone) {
      newErrors.contact = 'At least one contact number is required';
    }
    
    // Mobile validation
    if (formData.mobile && !/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile = 'Mobile number must be 10 digits';
    }
    
    // Phone validation
    if (formData.phone && !/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    
    // State validation
    if (!formData.stateId) {
      newErrors.state = 'Please select a state';
    }
    
    // Photo validation
    if (formData.photo) {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
      if (!validTypes.includes(formData.photo.type)) {
        newErrors.photo = 'Photo must be in JPG or PNG format';
      }
      if (formData.photo.size > 5 * 1024 * 1024) { // 5MB limit
        newErrors.photo = 'Photo size must be less than 5MB';
      }
    }
    
    // Terms validation
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms and conditions';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitToAPI = async (userData) => {
    try {
      const formDataToSend = new FormData();
      
      Object.keys(userData).forEach(key => {
        if (key === 'hobbies') {
          formDataToSend.append(key, JSON.stringify(userData[key]));
        } else if (key === 'photo' && userData[key]) {
          formDataToSend.append(key, userData[key]);
        } else if (key !== 'photo') {
          formDataToSend.append(key, userData[key]);
        }
      });

      const response = await fetch('/api/user-registration', {
        method: 'POST',
        body: formDataToSend,
        headers: {
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      setSubmitMessage('Please fix the errors above');
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');
    console.log(formData);
    navigate("/")

   try {
    const result = await createUser(formData); 
    console.log(result)
    if(result.status=="Success"){
        console.log("Done");
    }
    setSubmitMessage('Registration successful!');

    setFormData({
      name: '',
      gender: '',
      dateOfBirth: '',
      email: '',
      mobile: '',
      phone: '',
      state: '',
      city: '',
      hobbies: [],
      photo: null,
      agreeTerms: false
    });


    navigate("/");
  } catch (error) {
    setSubmitMessage('Registration failed. Please try again.');
    console.error('Registration error:', error);
  } finally {
    setIsSubmitting(false);
  }
  };

  return (
    <>
     
      
      <div className="container py-5 "   >
        <div className="row justify-content-center">
          <div className="col-lg-10 col-xl-8" style={{width:"100%"}}>
            <div className="card shadow-lg border-0">
              <div className="card-header bg-gradient text-white text-center py-4" >
                <h2 className="mb-0 fw-bold header-color">User Registration Form</h2>
              </div>
              
              <div className="card-body p-5">
               
                <div className="row mb-4">
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">
                      Name<span className="text-danger ms-1">*</span>
                    </label>
                  </div>
                  <div className="col-md-9">
                    <input
                      type="text"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      name="name"
                      placeholder="Enter full name"
                      value={formData.name}
                      onChange={handleInputChange}
                      maxLength="25"
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>
                </div>

                {/* Gender Field */}
                <div className="row mb-4">
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">
                      Gender<span className="text-danger ms-1">*</span>
                    </label>
                  </div>
                  <div className="col-md-9">
                    <div className="d-flex gap-4">
                      <div className="form-check">
                        <input
                          type="radio"
                          className="form-check-input"
                          id="male"
                          name="gender"
                          value="Male"
                          checked={formData.gender === 'Male'}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label" htmlFor="male">Male</label>
                      </div>
                      <div className="form-check">
                        <input
                          type="radio"
                          className="form-check-input"
                          id="female"
                          name="gender"
                          value="Female"
                          checked={formData.gender === 'Female'}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label" htmlFor="female">Female</label>
                      </div>
                    </div>
                    {errors.gender && <div className="text-danger small mt-1">{errors.gender}</div>}
                  </div>
                </div>

                {/* Date of Birth */}
                <div className="row mb-4">
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">
                      Date of Birth<span className="text-danger ms-1">*</span>
                    </label>
                  </div>
                  <div className="col-md-9">
                    <input
                      type="date"
                      className={`form-control ${errors.dateOfBirth ? 'is-invalid' : ''}`}
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                    />
                    {errors.dateOfBirth && <div className="invalid-feedback">{errors.dateOfBirth}</div>}
                  </div>
                </div>

                {/* Email Address */}
                <div className="row mb-4">
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Email Address</label>
                  </div>
                  <div className="col-md-9">
                    <input
                      type="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      name="email"
                      placeholder="Enter email address (optional)"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>
                </div>

                {/* Contact Numbers */}
                <div className="row mb-4">
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">
                      Contact Numbers<span className="text-danger ms-1">*</span>
                    </label>
                  </div>
                  <div className="col-md-9">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <input
                          type="tel"
                          className={`form-control ${errors.mobile || errors.contact ? 'is-invalid' : ''}`}
                          name="mobile"
                          placeholder="Mobile Number"
                          value={formData.mobile}
                          onChange={handleInputChange}
                          maxLength="10"
                        />
                        {errors.mobile && <div className="invalid-feedback">{errors.mobile}</div>}
                      </div>
                      <div className="col-md-6">
                        <input
                          type="tel"
                          className={`form-control ${errors.phone || errors.contact ? 'is-invalid' : ''}`}
                          name="phone"
                          placeholder="Phone Number"
                          value={formData.phone}
                          onChange={handleInputChange}
                          maxLength="10"
                        />
                        {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                      </div>
                    </div>
                    {errors.contact && <div className="text-danger small mt-1">{errors.contact}</div>}
                  </div>
                </div>

                {/* State */}
                <div className="row mb-4">
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">
                      State<span className="text-danger ms-1">*</span>
                    </label>
                  </div>
                  <div className="col-md-9">
                   <select
  className={`form-select ${errors.state ? 'is-invalid' : ''}`}
  name="stateId"
  value={formData.stateId}
  onChange={handleStateChange}
>
  <option value="">Select State</option>
  {state.map(s => (
    <option key={s.id} value={s.id}>
      {s.name}
    </option>
  ))}
</select>
                    {errors.state && <div className="invalid-feedback">{errors.state}</div>}
                  </div>
                </div>

                {/* City */}
                <div className="row mb-4">
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">City</label>
                  </div>
                 
                  <div className="col-md-9">
  <select
    className={`form-select ${errors.city ? 'is-invalid' : ''}`}
    name="city"
    value={city.name} 
    onChange={handleCityChange}
  >
    <option value="">Select city</option>
    {city.map(s => (
      <option key={s.id} value={s.id}>{s.name}</option>
    ))}
  </select>
  {errors.city && <div className="invalid-feedback">{errors.city}</div>}
</div>
                </div>

                {/* Hobbies */}
                <div className="row mb-4">
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Hobbies</label>
                  </div>
                  <div className="col-md-9">
                    <div className="row">
                      {hobbies.map(hobby => (
                        <div key={hobby} className="col-md-3 mb-2">
                          <div className="form-check">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              id={hobby.toLowerCase()}
                              checked={formData.hobbies.includes(hobby)}
                              onChange={() => handleHobbyChange(hobby)}
                            />
                            <label className="form-check-label" htmlFor={hobby.toLowerCase()}>
                              {hobby}
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Photo Upload */}
                <div className="row mb-4">
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Photo</label>
                  </div>
                  <div className="col-md-9">
                    <input
                      type="file"
                      className={`form-control ${errors.photo ? 'is-invalid' : ''}`}
                      name="photo"
                      accept=".jpg,.jpeg,.png"
                      onChange={handleFileChange}
                    />
                    {errors.photo && <div className="invalid-feedback">{errors.photo}</div>}
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="row mb-5">
                  <div className="col-md-3"></div>
                  <div className="col-md-9">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className={`form-check-input ${errors.agreeTerms ? 'is-invalid' : ''}`}
                        id="agreeTerms"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label" htmlFor="agreeTerms">
                        I agree to the <strong>Terms and Conditions</strong>
                      </label>
                      {errors.agreeTerms && <div className="text-danger small mt-1">{errors.agreeTerms}</div>}
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="row">
                  <div className="col-md-3"></div>
                  <div className="col-md-9">
                    <button 
                      type="button" 
                      className="btn btn-lg px-5 text-white shadow"
                      style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Submitting...
                        </>
                      ) : (
                        'Submit '
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddEmployee;