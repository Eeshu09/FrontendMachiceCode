import axios from "axios";
const API_BASE_URL = "https://localhost:7029/"; 

export const getUsers = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}api/User`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products", error);
    throw error;
  }
};

// Get product by ID
export const getProductById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product with ID ${id}`, error);
    throw error;
  }
};

// Create a new User


export const createUser = async (user) => {
  try {
    console.log("CreaateUserData",user)
    const response = await axios.post(`${API_BASE_URL}api/User`,user);
    console.log("Response",response)
    return response.data;
  } catch (error) {
    console.error("Error creating product", error);
    throw error;
  }
};

//Get All the State

export const getState = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}api/state`);
    console.log("Response",response)
    return response.data;
  } catch (error) {
    console.error("Error creating product", error);
    throw error;
  }
};
export const getCities = async (stateId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}api/city/${stateId}`);
    console.log("cityResponse",response)
    return response.data;
  } catch (error) {
    console.error("Error creating product", error);
    throw error;
  }
};

// Update a product


// Delete a product

